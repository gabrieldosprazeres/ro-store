# Data Architecture — RO Store
**Baseado no:** PRD v2.0, Stories, Architecture v1.0
**Versão:** 1.0

---

## 1. Diagrama de Entidades (Resumo)

```
profiles ──1:N──→ orders ──1:1──→ licenses
    │                │
    │                ├──1:N──→ downloads
    │                │
    │                └──────→ products (FK)
    │
    └──1:N──→ audit_logs
```

**6 tabelas** + **2 enums** + **1 tipo customizado**

---

## 2. Enums

```sql
-- Status do pedido
CREATE TYPE order_status AS ENUM (
  'pending',      -- Pix gerado, aguardando pagamento
  'paid',         -- Pagamento confirmado
  'cancelled',    -- Expirado ou cancelado
  'refunded'      -- Reembolsado manualmente
);

-- Categoria do produto
CREATE TYPE product_category AS ENUM (
  'script_npc',   -- Script NPC (.txt)
  'plugin_cpp',   -- Plugin C++ (.dll/.so)
  'visual_mod'    -- Modificação visual (sprites, textures)
);

-- Emulador suportado
CREATE TYPE emulator_type AS ENUM (
  'rathena',
  'hercules',
  'both'
);

-- Role do usuário
CREATE TYPE user_role AS ENUM (
  'customer',
  'admin'
);
```

---

## 3. Tabelas

### 3.1. `profiles`

Estende o `auth.users` do Supabase. Criada automaticamente via trigger ao registrar.

```sql
CREATE TABLE profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL,
  full_name       TEXT,
  cpf             TEXT,                           -- criptografado via pgcrypto
  discord_id      TEXT,                           -- Discord user ID
  discord_username TEXT,                          -- Discord username (display)
  avatar_url      TEXT,                           -- URL do avatar Discord
  role            user_role NOT NULL DEFAULT 'customer',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Constraints
ALTER TABLE profiles ADD CONSTRAINT profiles_email_unique UNIQUE (email);
ALTER TABLE profiles ADD CONSTRAINT profiles_discord_id_unique UNIQUE (discord_id);
```

**Decisão — snapshot vs normalização:**
- `email`, `discord_username`, `avatar_url`: normalizados (sempre refletem estado atual). Se Discord mudar username, atualiza aqui.
- `cpf`: dado sensível, criptografado com `pgcrypto` (`pgp_sym_encrypt`/`pgp_sym_decrypt` com chave em env var).

---

### 3.2. `products`

```sql
CREATE TABLE products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  price           INTEGER NOT NULL,               -- em centavos (R$ 49,90 = 4990)
  category        product_category NOT NULL,
  emulator        emulator_type NOT NULL,
  compatibility   JSONB NOT NULL DEFAULT '{}',    -- { hexed_date, install_type, requirements }
  images          TEXT[] NOT NULL DEFAULT '{}',   -- URLs do Supabase Storage (bucket público)
  video_url       TEXT,                            -- YouTube embed URL
  file_path       TEXT NOT NULL,                   -- path no bucket privado do Storage
  is_active       BOOLEAN NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Constraints
ALTER TABLE products ADD CONSTRAINT products_slug_unique UNIQUE (slug);
ALTER TABLE products ADD CONSTRAINT products_price_positive CHECK (price > 0);
```

**Decisão — preço em centavos (INTEGER):**
- Evita problemas de arredondamento de `NUMERIC`/`DECIMAL` em cálculos.
- `4990` = R$ 49,90. Formatação é responsabilidade do frontend (`formatCurrency`).
- Padrão usado por Stripe, Asaas, Mercado Pago.

**Decisão — `compatibility` como JSONB:**
- Estrutura pode variar por produto (plugin C++ tem requisitos de compilador, script NPC não).
- JSONB permite flexibilidade sem precisar de tabelas auxiliares.
- Estrutura esperada:
```json
{
  "hexed_date": "2021-11-03",
  "install_type": "Source C++ compilation",
  "requirements": "GCC 9+, rAthena commit abc123+",
  "client_version": "2021-11-03aRagexe"
}
```

---

### 3.3. `orders`

```sql
CREATE TABLE orders (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  product_id          UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,

  -- Snapshot no momento da compra
  product_title       TEXT NOT NULL,               -- título do produto na hora da compra
  amount              INTEGER NOT NULL,             -- preço em centavos na hora da compra

  -- Pagamento
  status              order_status NOT NULL DEFAULT 'pending',
  payment_id          TEXT,                         -- ID da cobrança no Asaas
  payment_method      TEXT NOT NULL DEFAULT 'pix',

  -- Proteção legal
  terms_accepted_at   TIMESTAMPTZ,                 -- quando aceitou os termos
  terms_ip            INET,                         -- IP no momento do aceite

  -- Timestamps
  paid_at             TIMESTAMPTZ,                  -- quando o pagamento foi confirmado
  cancelled_at        TIMESTAMPTZ,                  -- quando foi cancelado/expirado
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Constraints
ALTER TABLE orders ADD CONSTRAINT orders_amount_positive CHECK (amount > 0);
ALTER TABLE orders ADD CONSTRAINT orders_payment_id_unique UNIQUE (payment_id);
```

**Decisão — snapshots (`product_title`, `amount`):**
- O preço e título do produto podem mudar no futuro. O pedido precisa refletir o que era no momento da compra.
- `product_id` mantém o relacionamento para navegação, mas `product_title` e `amount` são o registro histórico.

**Decisão — `ON DELETE RESTRICT`:**
- Não permitir deletar usuário ou produto que tem pedidos. Protege integridade.
- Produto pode ser desativado (`is_active = false`) mas nunca deletado se tem pedidos.

---

### 3.4. `licenses`

```sql
CREATE TABLE licenses (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  license_key     TEXT NOT NULL,
  bound_ip        INET,                            -- IP do servidor vinculado
  ip_changed_at   TIMESTAMPTZ,                     -- última alteração de IP
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Constraints
ALTER TABLE licenses ADD CONSTRAINT licenses_order_id_unique UNIQUE (order_id);
ALTER TABLE licenses ADD CONSTRAINT licenses_license_key_unique UNIQUE (license_key);
```

**Decisão — 1:1 com `orders`:**
- Cada pedido pago gera exatamente uma licença. `UNIQUE(order_id)` garante isso.
- Licença é criada automaticamente via trigger quando `orders.status` muda para `paid`.

---

### 3.5. `downloads`

```sql
CREATE TABLE downloads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  ip_address      INET NOT NULL,
  user_agent      TEXT,
  downloaded_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**Sem `updated_at`** — downloads são append-only, nunca editados.

**Decisão — tabela separada (não contador em `orders`):**
- Cada download é um evento com IP e timestamp próprio. Essencial para auditoria anti-chargeback.
- Contar downloads: `SELECT COUNT(*) FROM downloads WHERE order_id = ?`
- Limite de 5 verificado na Server Action antes de gerar Signed URL.

---

### 3.6. `audit_logs`

```sql
CREATE TABLE audit_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES profiles(id) ON DELETE SET NULL,
  action          TEXT NOT NULL,                    -- ex: 'order.created', 'download.completed'
  entity          TEXT NOT NULL,                    -- ex: 'orders', 'licenses', 'downloads'
  entity_id       UUID,                             -- ID do registro relacionado
  metadata        JSONB NOT NULL DEFAULT '{}',     -- dados extras
  ip_address      INET,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**Sem `updated_at`** — logs são imutáveis (append-only).

**`ON DELETE SET NULL` em `user_id`** — se um usuário for removido, o log permanece (com user_id NULL).

### Ações logadas

| Action | Entity | Quando |
|--------|--------|--------|
| `user.login` | `profiles` | Login via Discord |
| `order.created` | `orders` | Pedido criado no checkout |
| `order.paid` | `orders` | Pagamento confirmado (webhook) |
| `order.cancelled` | `orders` | Pix expirado ou cancelado |
| `terms.accepted` | `orders` | Aceite dos termos no checkout |
| `license.created` | `licenses` | Licença gerada após pagamento |
| `license.ip_changed` | `licenses` | IP do servidor alterado |
| `download.completed` | `downloads` | Arquivo baixado |
| `product.created` | `products` | Admin criou produto |
| `product.updated` | `products` | Admin editou produto |
| `product.deleted` | `products` | Admin desativou produto |

---

## 4. Relacionamentos

```
auth.users
    │
    └──1:1──→ profiles (id = auth.users.id)
                  │
                  ├──1:N──→ orders
                  │             │
                  │             ├──1:1──→ licenses
                  │             │
                  │             ├──1:N──→ downloads
                  │             │
                  │             └──N:1──→ products
                  │
                  └──1:N──→ audit_logs
```

| Relação | FK | ON DELETE |
|---------|-----|-----------|
| `profiles` → `auth.users` | `profiles.id` | CASCADE (Supabase gerencia) |
| `orders` → `profiles` | `orders.user_id` | RESTRICT |
| `orders` → `products` | `orders.product_id` | RESTRICT |
| `licenses` → `orders` | `licenses.order_id` | RESTRICT |
| `downloads` → `orders` | `downloads.order_id` | RESTRICT |
| `downloads` → `profiles` | `downloads.user_id` | RESTRICT |
| `audit_logs` → `profiles` | `audit_logs.user_id` | SET NULL |

---

## 5. RLS Policies

### `profiles`

| Policy | Ação | Regra |
|--------|------|-------|
| `profiles_select_own` | SELECT | `id = auth.uid()` |
| `profiles_update_own` | UPDATE | `id = auth.uid()` |
| `profiles_select_admin` | SELECT | `EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')` |

> Admin pode ver todos os perfis (para detalhes de pedidos). Usuário comum só vê o próprio.

### `products`

| Policy | Ação | Regra |
|--------|------|-------|
| `products_select_active` | SELECT | `is_active = true` (público) |
| `products_select_admin` | SELECT | role = admin (vê todos, incluindo inativos) |
| `products_insert_admin` | INSERT | role = admin |
| `products_update_admin` | UPDATE | role = admin |
| `products_delete_admin` | DELETE | role = admin |

### `orders`

| Policy | Ação | Regra |
|--------|------|-------|
| `orders_select_own` | SELECT | `user_id = auth.uid()` |
| `orders_insert_own` | INSERT | `user_id = auth.uid()` |
| `orders_select_admin` | SELECT | role = admin |

> Atualização de status (paid, cancelled) feita via `service_role` no webhook. Sem policy de UPDATE para o client.

### `licenses`

| Policy | Ação | Regra |
|--------|------|-------|
| `licenses_select_own` | SELECT | `order_id IN (SELECT id FROM orders WHERE user_id = auth.uid())` |
| `licenses_update_own` | UPDATE | mesma regra (só `bound_ip` e `ip_changed_at`) |
| `licenses_select_admin` | SELECT | role = admin |

> Licença é criada via trigger (service_role). Client só lê e atualiza IP.

### `downloads`

| Policy | Ação | Regra |
|--------|------|-------|
| `downloads_insert_own` | INSERT | `user_id = auth.uid()` |
| `downloads_select_admin` | SELECT | role = admin |

> Usuário comum não precisa listar downloads (a contagem vem via Server Action). Admin vê tudo para auditoria.

### `audit_logs`

| Policy | Ação | Regra |
|--------|------|-------|
| `audit_logs_select_admin` | SELECT | role = admin |

> Inserção via `service_role` (triggers e Server Actions). Nenhum client escreve diretamente. Admin-only para leitura.

---

## 6. Triggers e Functions

### 6.1. `fn_update_timestamp` (global)

```sql
CREATE OR REPLACE FUNCTION fn_update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

Aplicar em: `profiles`, `products`, `orders`, `licenses`.

```sql
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_licenses_updated_at BEFORE UPDATE ON licenses
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();
```

### 6.2. `fn_create_profile_on_signup`

Cria um registro em `profiles` quando um novo usuário se registra via Supabase Auth.

```sql
CREATE OR REPLACE FUNCTION fn_create_profile_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, discord_id, discord_username, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    NEW.raw_user_meta_data->>'provider_id',
    COALESCE(NEW.raw_user_meta_data->>'custom_claims'->>'global_name', NEW.raw_user_meta_data->>'name', ''),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_auth_users_after_insert
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION fn_create_profile_on_signup();
```

### 6.3. `fn_generate_license_on_payment`

Gera license key automaticamente quando o pedido é pago.

```sql
CREATE OR REPLACE FUNCTION fn_generate_license_on_payment()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'paid' AND OLD.status = 'pending' THEN
    INSERT INTO licenses (order_id, license_key)
    VALUES (NEW.id, encode(gen_random_bytes(16), 'hex'));

    -- Atualiza paid_at
    NEW.paid_at = now();
  END IF;

  IF NEW.status = 'cancelled' AND OLD.status = 'pending' THEN
    NEW.cancelled_at = now();
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_orders_before_update_status
  BEFORE UPDATE OF status ON orders
  FOR EACH ROW EXECUTE FUNCTION fn_generate_license_on_payment();
```

**Decisão — BEFORE UPDATE (não AFTER):**
- Permite modificar `NEW.paid_at` e `NEW.cancelled_at` na mesma transação.
- License key gerada como hex de 16 bytes aleatórios (32 caracteres): `a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`.

---

## 7. Índices

```sql
-- profiles
CREATE INDEX idx_profiles_role ON profiles (role);
CREATE INDEX idx_profiles_discord_id ON profiles (discord_id);

-- products
CREATE INDEX idx_products_slug ON products (slug);                -- lookup por slug (PDP)
CREATE INDEX idx_products_category ON products (category);         -- filtro por categoria
CREATE INDEX idx_products_emulator ON products (emulator);         -- filtro por emulador
CREATE INDEX idx_products_is_active ON products (is_active);       -- vitrine (só ativos)
CREATE INDEX idx_products_active_filter ON products (is_active, category, emulator);  -- filtro composto

-- orders
CREATE INDEX idx_orders_user_id ON orders (user_id);               -- "meus pedidos"
CREATE INDEX idx_orders_status ON orders (status);                  -- filtro admin
CREATE INDEX idx_orders_payment_id ON orders (payment_id);          -- webhook lookup
CREATE INDEX idx_orders_created_at ON orders (created_at DESC);     -- ordenação admin

-- licenses
CREATE INDEX idx_licenses_order_id ON licenses (order_id);          -- join com orders
CREATE INDEX idx_licenses_license_key ON licenses (license_key);    -- lookup por key

-- downloads
CREATE INDEX idx_downloads_order_id ON downloads (order_id);        -- contagem de downloads
CREATE INDEX idx_downloads_user_id ON downloads (user_id);          -- auditoria

-- audit_logs
CREATE INDEX idx_audit_logs_user_id ON audit_logs (user_id);        -- filtro por usuário
CREATE INDEX idx_audit_logs_action ON audit_logs (action);           -- filtro por ação
CREATE INDEX idx_audit_logs_entity ON audit_logs (entity, entity_id); -- lookup por entidade
CREATE INDEX idx_audit_logs_created_at ON audit_logs (created_at DESC); -- ordenação
```

---

## 8. Storage Buckets

| Bucket | Acesso | Conteúdo |
|--------|--------|----------|
| `product-images` | **Público** | Imagens dos produtos (thumbnails, screenshots) |
| `product-files` | **Privado** | Arquivos para download (.zip, .dll, .so) |

### Policies do Storage

**`product-images` (público):**
- SELECT: público (qualquer pessoa pode ver imagens)
- INSERT/UPDATE/DELETE: apenas admin

**`product-files` (privado):**
- SELECT: nunca direto (sempre via Signed URL gerada pelo Server Action)
- INSERT/UPDATE/DELETE: apenas admin

---

## 9. Decisões de Modelagem

| # | Decisão | Alternativa descartada | Motivo |
|---|---------|----------------------|--------|
| 1 | **Preço em centavos (INTEGER)** | NUMERIC/DECIMAL | Evita arredondamento. Padrão de gateways (Stripe, Asaas) |
| 2 | **Snapshot de preço e título em `orders`** | Só FK para products | Preço pode mudar. Pedido precisa refletir o valor pago |
| 3 | **License key como hex(16 bytes)** | UUID v4 | Hex é mais curto (32 chars vs 36) e não tem formato previsível |
| 4 | **`downloads` como tabela separada** | Contador em orders | Cada download é evento auditável com IP/timestamp próprio |
| 5 | **`audit_logs` imutável (append-only)** | Soft delete em logs | Logs de auditoria nunca devem ser editáveis (prova legal) |
| 6 | **Enums no Postgres** | Strings com CHECK | Enums são type-safe e documentam os valores válidos |
| 7 | **CPF criptografado** | Texto plano | Dado sensível (LGPD). Criptografar com pgcrypto |
| 8 | **`ON DELETE RESTRICT`** em orders | CASCADE | Nunca deletar produto/usuário que tem pedidos. Protege integridade |
| 9 | **IP como INET** | TEXT | INET valida formato e permite operações de rede nativas do Postgres |
| 10 | **Sem tabela `order_items`** | orders com items[] | Loja single-product checkout (1 pedido = 1 produto). Sem carrinho no MVP |
| 11 | **Trigger gera licença** | Server Action gera licença | Trigger garante atomicidade — se o status mudou para paid, a licença existe. Sem race condition |

---

## 10. Migration Inicial (SQL Completo)

O SQL completo da migration está documentado acima nas seções de cada tabela. A ordem de execução é:

```
1. Enums (order_status, product_category, emulator_type, user_role)
2. Function fn_update_timestamp()
3. Tabela profiles + trigger updated_at + trigger signup
4. Tabela products + trigger updated_at
5. Tabela orders + trigger updated_at + trigger payment status
6. Tabela licenses + trigger updated_at
7. Tabela downloads
8. Tabela audit_logs
9. Índices
10. RLS policies (enable RLS em todas as tabelas + policies)
11. Storage buckets + policies
```

---

*Data Architecture gerada pelo Data Architect em 16/02/2026.*
