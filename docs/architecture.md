# Arquitetura — RO Store
**Baseado no:** PRD v2.0, Stories, Design System v1.0, UI Flow v1.0
**Versão:** 1.0

---

## 1. Stack

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework | Next.js (App Router, Server Components, SSR) | 16 |
| Runtime | React | 19 |
| Linguagem | TypeScript (strict) | 5.x |
| Backend | Supabase (Postgres + Auth + Storage + Edge Functions) | — |
| Estilização | Tailwind CSS + shadcn/ui | 4.x + latest |
| Estado servidor | TanStack React Query | 5.x |
| Formulários | react-hook-form + zod | 7.x + 3.x |
| Toasts | sonner | latest |
| Gráficos | recharts | 2.x |
| Ícones | lucide-react | latest |
| Pagamento | Asaas API (Pix) | v3 |
| Email | Resend | latest |

---

## 2. Estrutura de Pastas

```
ro-store/
├── docs/                              # Documentação do projeto (PO, Design, Arch)
├── public/
│   ├── favicon.ico
│   ├── og-image.png                   # Open Graph default
│   └── robots.txt
├── src/
│   ├── app/                           # App Router (rotas)
│   │   ├── (store)/                   # Route group: loja pública
│   │   │   ├── layout.tsx             # StoreLayout (Header + Footer)
│   │   │   ├── page.tsx               # Redirect → /products
│   │   │   └── products/
│   │   │       ├── page.tsx           # Vitrine (catálogo)
│   │   │       └── [slug]/
│   │   │           └── page.tsx       # PDP (página do produto)
│   │   │
│   │   ├── (auth)/                    # Route group: autenticação
│   │   │   ├── layout.tsx             # AuthLayout (centralizado)
│   │   │   ├── login/
│   │   │   │   └── page.tsx           # Login Discord
│   │   │   └── callback/
│   │   │       └── route.ts           # OAuth callback handler
│   │   │
│   │   ├── (checkout)/                # Route group: checkout
│   │   │   ├── layout.tsx             # CheckoutLayout (sem header/footer)
│   │   │   └── checkout/
│   │   │       ├── [slug]/
│   │   │       │   └── page.tsx       # Checkout (CPF + termos + Pix)
│   │   │       └── success/
│   │   │           └── page.tsx       # Confirmação de pagamento
│   │   │
│   │   ├── (account)/                 # Route group: área do cliente
│   │   │   ├── layout.tsx             # StoreLayout (reutiliza)
│   │   │   └── account/
│   │   │       ├── page.tsx           # Redirect → /account/orders
│   │   │       ├── orders/
│   │   │       │   └── page.tsx       # Meus pedidos
│   │   │       └── downloads/
│   │   │           └── page.tsx       # Meus downloads + licenças
│   │   │
│   │   ├── (admin)/                   # Route group: painel admin
│   │   │   ├── layout.tsx             # DashboardLayout (sidebar)
│   │   │   └── admin/
│   │   │       ├── page.tsx           # Redirect → /admin/dashboard
│   │   │       ├── dashboard/
│   │   │       │   └── page.tsx       # Dashboard de vendas
│   │   │       ├── products/
│   │   │       │   ├── page.tsx       # Lista de produtos
│   │   │       │   ├── new/
│   │   │       │   │   └── page.tsx   # Criar produto
│   │   │       │   └── [id]/
│   │   │       │       └── edit/
│   │   │       │           └── page.tsx # Editar produto
│   │   │       ├── orders/
│   │   │       │   ├── page.tsx       # Lista de pedidos
│   │   │       │   └── [id]/
│   │   │       │       └── page.tsx   # Detalhe do pedido
│   │   │       └── logs/
│   │   │           └── page.tsx       # Logs de auditoria
│   │   │
│   │   ├── api/                       # Route Handlers
│   │   │   └── webhooks/
│   │   │       └── asaas/
│   │   │           └── route.ts       # Webhook Asaas (confirmação Pix)
│   │   │
│   │   ├── layout.tsx                 # Root layout (providers, fonts, metadata)
│   │   ├── not-found.tsx              # 404 page
│   │   └── error.tsx                  # Error boundary global
│   │
│   ├── components/
│   │   ├── ui/                        # shadcn/ui (atoms — gerado via CLI)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── sheet.tsx              # Mobile menu (sidebar)
│   │   │   ├── dialog.tsx             # Modais de confirmação
│   │   │   ├── table.tsx              # Admin tables
│   │   │   ├── tabs.tsx               # Pedidos/Downloads tabs
│   │   │   ├── checkbox.tsx           # Termos do checkout
│   │   │   ├── label.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dropdown-menu.tsx      # Avatar menu
│   │   │   └── chart.tsx              # recharts wrapper (shadcn)
│   │   │
│   │   ├── layouts/                   # Layout components
│   │   │   ├── header.tsx             # Header (logo + nav + avatar)
│   │   │   ├── footer.tsx             # Footer
│   │   │   ├── sidebar-nav.tsx        # Admin sidebar navigation
│   │   │   └── mobile-menu.tsx        # Hambúrguer menu (Sheet)
│   │   │
│   │   ├── store/                     # Vitrine e catálogo
│   │   │   ├── product-card.tsx       # Card de produto na vitrine
│   │   │   ├── product-grid.tsx       # Grid de cards
│   │   │   ├── product-filters.tsx    # Filtros (emulador, tipo)
│   │   │   ├── search-bar.tsx         # Busca
│   │   │   └── empty-state.tsx        # Estado vazio
│   │   │
│   │   ├── product/                   # PDP (página do produto)
│   │   │   ├── product-gallery.tsx    # Carrossel de imagens + vídeo
│   │   │   ├── product-info.tsx       # Título, preço, descrição
│   │   │   ├── compatibility-table.tsx # Tabela de compatibilidade
│   │   │   └── buy-button.tsx         # CTA de compra (client component)
│   │   │
│   │   ├── checkout/                  # Checkout e pagamento
│   │   │   ├── checkout-summary.tsx   # Resumo do pedido
│   │   │   ├── checkout-form.tsx      # Formulário (CPF + termos)
│   │   │   ├── pix-payment.tsx        # QR Code + copia-e-cola + timer
│   │   │   └── payment-status.tsx     # Status polling (aguardando/confirmado)
│   │   │
│   │   ├── account/                   # Área do cliente
│   │   │   ├── order-list.tsx         # Lista de pedidos
│   │   │   ├── order-row.tsx          # Linha de pedido
│   │   │   ├── license-card.tsx       # Card de licença + download + IP
│   │   │   ├── ip-binding-form.tsx    # Formulário de IP binding
│   │   │   └── download-button.tsx    # Botão download com contador
│   │   │
│   │   ├── admin/                     # Painel admin
│   │   │   ├── stats-card.tsx         # Card de métrica (total vendas, etc.)
│   │   │   ├── sales-chart.tsx        # Gráfico recharts
│   │   │   ├── product-form.tsx       # Formulário CRUD de produto
│   │   │   ├── orders-table.tsx       # Tabela de pedidos
│   │   │   ├── audit-log-table.tsx    # Tabela de logs
│   │   │   └── image-upload.tsx       # Upload de imagens
│   │   │
│   │   └── shared/                    # Componentes reutilizáveis
│   │       ├── copy-button.tsx        # Botão copiar (license key, Pix)
│   │       ├── price-tag.tsx          # Preço formatado
│   │       ├── status-badge.tsx       # Badge com cor semântica
│   │       ├── compatibility-badge.tsx # Badge de emulador/tipo
│   │       ├── filter-chip.tsx        # Chip de filtro toggle
│   │       └── page-header.tsx        # Título + descrição de página
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts              # Supabase client (browser)
│   │   │   ├── server.ts              # Supabase client (server components/actions)
│   │   │   └── middleware.ts          # Supabase auth helpers para middleware
│   │   │
│   │   ├── actions/                   # Server Actions (mutations)
│   │   │   ├── auth.ts                # Login/logout Discord
│   │   │   ├── orders.ts              # Criar pedido, atualizar status
│   │   │   ├── products.ts            # CRUD de produtos (admin)
│   │   │   ├── licenses.ts            # Gerar licença, atualizar IP
│   │   │   ├── downloads.ts           # Registrar download, gerar signed URL
│   │   │   ├── checkout.ts            # Criar cobrança Pix (Asaas)
│   │   │   └── profile.ts             # Atualizar CPF, dados do perfil
│   │   │
│   │   ├── services/                  # Lógica de negócio (pura, sem framework)
│   │   │   ├── license.ts             # Gerar license key, validar IP binding
│   │   │   ├── payment.ts             # Lógica de pagamento (status, expiração)
│   │   │   └── audit.ts               # Registrar evento no audit log
│   │   │
│   │   ├── integrations/              # Clients de APIs externas
│   │   │   ├── asaas/
│   │   │   │   ├── client.ts          # Asaas API client (fetch wrapper)
│   │   │   │   ├── types.ts           # Tipos da API Asaas
│   │   │   │   └── webhooks.ts        # Validação de webhook signature
│   │   │   └── resend/
│   │   │       ├── client.ts          # Resend API client
│   │   │       └── templates.ts       # Templates de email (purchase, reminder)
│   │   │
│   │   ├── validators/                # Schemas zod (validação + tipos)
│   │   │   ├── auth.ts                # Profile schema (CPF)
│   │   │   ├── product.ts             # Product form schema
│   │   │   ├── checkout.ts            # Checkout schema (CPF + termos)
│   │   │   ├── license.ts             # IP binding schema
│   │   │   └── env.ts                 # Validação de env vars
│   │   │
│   │   ├── queries/                   # TanStack Query — query keys + fetchers
│   │   │   ├── products.ts            # useProducts, useProduct
│   │   │   ├── orders.ts              # useOrders, useOrder
│   │   │   ├── licenses.ts            # useLicenses
│   │   │   ├── admin.ts               # useAdminStats, useAdminOrders
│   │   │   └── keys.ts                # Query key factory
│   │   │
│   │   └── utils.ts                   # Funções puras (formatCurrency, formatDate, cn)
│   │
│   ├── hooks/                         # Custom hooks (client-side)
│   │   ├── use-auth.ts                # Hook de sessão/usuário
│   │   ├── use-payment-status.ts      # Polling status do pagamento
│   │   └── use-countdown.ts           # Timer de expiração do Pix
│   │
│   ├── types/                         # TypeScript types/interfaces
│   │   ├── database.ts                # Tipos gerados do Supabase (supabase gen types)
│   │   └── index.ts                   # Tipos do domínio (Product, Order, License, etc.)
│   │
│   └── styles/
│       └── globals.css                # Tailwind directives + CSS variables (design tokens)
│
├── supabase/
│   ├── migrations/                    # SQL migrations (Data Architect define)
│   └── config.toml                    # Supabase config local
│
├── .env.local                         # Variáveis de ambiente (não commitado)
├── .env.example                       # Template de env vars (commitado)
├── middleware.ts                       # Next.js middleware (auth + redirect)
├── next.config.ts                     # Next.js config
├── tailwind.config.ts                 # Tailwind config (tokens do design system)
├── tsconfig.json                      # TypeScript config (strict)
├── components.json                    # shadcn/ui config
├── package.json
└── .gitignore
```

---

## 3. Padrão de Rotas

### Route Groups e Layouts

| Route Group | Layout | Auth | Descrição |
|-------------|--------|------|-----------|
| `(store)` | StoreLayout | Pública | Vitrine, PDP |
| `(auth)` | AuthLayout | Pública | Login Discord, callback OAuth |
| `(checkout)` | CheckoutLayout | Protegida | Checkout, confirmação |
| `(account)` | StoreLayout | Protegida | Pedidos, downloads |
| `(admin)` | DashboardLayout | Protegida (admin) | Dashboard, CRUD, logs |

### Mapa de URLs

| URL | Método | Page/Route | Descrição |
|-----|--------|-----------|-----------|
| `/` | GET | `(store)/page.tsx` | Redirect → `/products` |
| `/products` | GET | `(store)/products/page.tsx` | Catálogo (SSR, filtros via searchParams) |
| `/products/[slug]` | GET | `(store)/products/[slug]/page.tsx` | PDP (SSR, SEO) |
| `/login` | GET | `(auth)/login/page.tsx` | Tela de login Discord |
| `/callback` | GET | `(auth)/callback/route.ts` | OAuth callback (Route Handler) |
| `/checkout/[slug]` | GET | `(checkout)/checkout/[slug]/page.tsx` | Checkout |
| `/checkout/success` | GET | `(checkout)/checkout/success/page.tsx` | Confirmação |
| `/account/orders` | GET | `(account)/account/orders/page.tsx` | Meus pedidos |
| `/account/downloads` | GET | `(account)/account/downloads/page.tsx` | Meus downloads |
| `/admin/dashboard` | GET | `(admin)/admin/dashboard/page.tsx` | Dashboard admin |
| `/admin/products` | GET | `(admin)/admin/products/page.tsx` | Lista produtos |
| `/admin/products/new` | GET | `(admin)/admin/products/new/page.tsx` | Criar produto |
| `/admin/products/[id]/edit` | GET | `(admin)/admin/products/[id]/edit/page.tsx` | Editar produto |
| `/admin/orders` | GET | `(admin)/admin/orders/page.tsx` | Lista pedidos |
| `/admin/orders/[id]` | GET | `(admin)/admin/orders/[id]/page.tsx` | Detalhe pedido |
| `/admin/logs` | GET | `(admin)/admin/logs/page.tsx` | Logs auditoria |
| `/api/webhooks/asaas` | POST | `api/webhooks/asaas/route.ts` | Webhook pagamento |

---

## 4. Decisões de Arquitetura

| # | Decisão | Alternativa descartada | Motivo |
|---|---------|----------------------|--------|
| 1 | **Next.js App Router** com Server Components por padrão | Pages Router | App Router é o padrão do Next.js 16. RSC reduz JS no client, melhora SEO e performance |
| 2 | **Server Actions** para mutations | API Routes para tudo | Server Actions integram com revalidação do cache. Menos boilerplate que criar endpoints REST |
| 3 | **Route Handler** apenas para webhook Asaas | Server Actions para webhook | Webhook precisa de endpoint HTTP público com URL fixa. Server Actions não servem para webhooks externos |
| 4 | **TanStack Query no client** para polling de pagamento | Supabase Realtime | Polling é mais simples e confiável para um caso único (status do Pix). Realtime adiciona complexidade desnecessária pro MVP |
| 5 | **Supabase Storage** com Signed URLs | Armazenar arquivos no filesystem | Storage com RLS + Signed URLs é seguro por design. Filesystem não escala e não tem controle de acesso |
| 6 | **Resend** para emails transacionais | Supabase Edge Functions + SMTP | Resend tem API simples, templates em React, bom free tier (100 emails/dia). Sem precisar de Edge Function |
| 7 | **Asaas** como gateway de pagamento | Banco Inter (mTLS), Mercado Pago | 0% taxa Pix, API REST simples, sem mTLS. Decisão do PO |
| 8 | **Middleware do Next.js** para proteção de rotas | Verificar auth em cada page | Middleware centraliza a lógica. Um lugar para definir regras de acesso |
| 9 | **`lib/queries/`** com TanStack Query | Fetch direto nos componentes | Query keys centralizados, cache consistente, invalidação previsível |
| 10 | **Monolito Next.js** (sem Edge Functions) | Edge Functions para pagamento | Toda lógica cabe no Next.js (Server Actions + Route Handler). Edge Functions só se surgir necessidade real |
| 11 | **Tipos gerados do Supabase** (`supabase gen types`) | Tipos manuais | Source of truth é o banco. Tipos gerados garantem sincronia |
| 12 | **Validação env vars com zod** | Acessar `process.env` direto | Fail fast no build se faltar variável. Type-safe |

---

## 5. Onde Fica Cada Lógica

| Tipo de lógica | Onde | Exemplo |
|---------------|------|---------|
| Buscar dados para exibir | **Server Component** (async) | `products/page.tsx` busca produtos do Supabase |
| Buscar dados para página com SEO | **Server Component** + `generateMetadata` | `products/[slug]/page.tsx` busca produto + gera meta tags |
| Criar pedido | **Server Action** `lib/actions/checkout.ts` | `createOrder()` → insere no banco + chama Asaas |
| CRUD de produto | **Server Action** `lib/actions/products.ts` | `createProduct()`, `updateProduct()`, `deleteProduct()` |
| Gerar Signed URL de download | **Server Action** `lib/actions/downloads.ts` | `generateDownloadUrl()` → Supabase Storage |
| Receber webhook Asaas | **Route Handler** `api/webhooks/asaas/route.ts` | Valida signature → atualiza pedido → gera licença |
| Gerar license key | **Service** `lib/services/license.ts` | Função pura que gera hash único |
| Registrar audit log | **Service** `lib/services/audit.ts` | Chamado por actions/webhook ao criar eventos |
| Validar CPF, formulários | **Validator** `lib/validators/*.ts` | Schemas zod reutilizados em forms e actions |
| Formatar moeda, data | **Utils** `lib/utils.ts` | `formatCurrency(4990)` → "R$ 49,90" |
| Polling status pagamento | **Hook** `hooks/use-payment-status.ts` | useQuery com refetchInterval até status = paid |
| Timer expiração Pix | **Hook** `hooks/use-countdown.ts` | Countdown client-side |
| Sessão do usuário | **Hook** `hooks/use-auth.ts` | `useAuth()` retorna user, session, isAdmin |

---

## 6. Autenticação e Autorização

### Fluxo Discord OAuth

```
1. Usuário clica "Entrar com Discord"
2. → supabase.auth.signInWithOAuth({ provider: 'discord' })
3. → Redireciona para Discord authorize
4. → Discord redireciona para /callback
5. → /callback (Route Handler) troca code por session
6. → Middleware detecta sessão → permite acesso
7. → Trigger no banco cria profile automaticamente
```

### Middleware (`middleware.ts`)

```
Rotas públicas (sem auth): /, /products/*, /login, /callback, /api/webhooks/*
Rotas protegidas (auth): /checkout/*, /account/*
Rotas admin (auth + role): /admin/*

Lógica:
1. Verificar sessão Supabase
2. Se rota protegida e sem sessão → redirect /login
3. Se rota admin e role ≠ admin → redirect /products (403)
4. Se /login e já logado → redirect /products
```

### Verificação de Role (Admin)

- **Banco:** coluna `role` na tabela `profiles` (enum: customer, admin)
- **Middleware:** verifica role antes de permitir acesso a `/admin/*`
- **RLS:** policies usam `auth.uid()` e join com `profiles.role` para proteger dados

---

## 7. Integrações Externas

### 7.1. Asaas (Pagamento Pix)

```
Fluxo:
1. Server Action createCheckout() → POST /api/v3/payments (Asaas)
   - Envia: customer (CPF, nome), value, billingType: "PIX"
   - Recebe: payment ID, QR Code, código copia-e-cola, expiration
2. Frontend exibe QR Code + timer + polling status
3. Asaas envia webhook POST /api/webhooks/asaas
   - Evento: PAYMENT_CONFIRMED
   - Route Handler valida → atualiza order → gera license → envia email
```

**Secrets (server-only):**
- `ASAAS_API_KEY` — API key do Asaas
- `ASAAS_WEBHOOK_TOKEN` — Token para validar webhooks
- `ASAAS_ENVIRONMENT` — "sandbox" ou "production"

**Segurança:**
- Nunca expor API key no client
- Validar webhook com token antes de processar
- Idempotência: verificar se pedido já foi processado antes de atualizar

### 7.2. Resend (Email Transacional)

```
Fluxo:
1. Webhook confirma pagamento → Server Action envia email
2. Templates em React (JSX) em lib/integrations/resend/templates.ts
3. Emails: confirmação de compra (license key + link), lembrete Pix pendente
```

**Secrets:**
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` — ex: "RO Store <noreply@rostore.com.br>"

### 7.3. Supabase

**Variáveis de ambiente:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ... # server-only, NUNCA no client
```

**Clients:**
- `lib/supabase/client.ts` — browser (usa anon key, respeita RLS)
- `lib/supabase/server.ts` — server components/actions (usa cookies para sessão)
- Webhook usa `service_role_key` para bypass RLS (precisa atualizar pedido de qualquer usuário)

---

## 8. Variáveis de Ambiente

### `.env.example` (commitado)

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Asaas
ASAAS_API_KEY=
ASAAS_WEBHOOK_TOKEN=
ASAAS_ENVIRONMENT=sandbox

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Validação (`lib/validators/env.ts`)

```typescript
// Validar no startup — fail fast se faltar variável
const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  ASAAS_API_KEY: z.string().min(1),
  ASAAS_WEBHOOK_TOKEN: z.string().min(1),
  ASAAS_ENVIRONMENT: z.enum(["sandbox", "production"]),
  RESEND_API_KEY: z.string().min(1),
  RESEND_FROM_EMAIL: z.string().email(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
})
```

---

## 9. Regras Técnicas do Projeto

### Componentes
1. **Server Components por padrão.** Só adicionar `"use client"` quando precisa de interatividade (hooks, events, state)
2. **Um componente por arquivo.** Nomeado em kebab-case (`product-card.tsx`), exporta em PascalCase (`ProductCard`)
3. **Props tipadas.** Sempre definir interface/type para props. Inferir de zod quando possível
4. **Máximo 200 linhas por arquivo.** Se passou, extrair componentes ou lógica

### Data Fetching
5. **Server Components** buscam dados diretamente (async/await). Sem useEffect para fetch inicial
6. **TanStack Query** apenas no client quando precisa de polling, refetch ou cache client-side (ex: status pagamento)
7. **Nunca chamar API externa do client.** Sempre via Server Action ou Route Handler

### Validação
8. **Zod em toda boundary.** Input de formulário, params de URL, body de webhook, env vars
9. **Validar no server sempre.** Client-side validation é UX, server-side é segurança
10. **Não duplicar tipos.** Usar `z.infer<typeof schema>` para derivar tipos dos schemas

### Segurança
11. **Secrets nunca no client.** Só em Server Actions, Route Handlers, middleware
12. **Service role key** só no webhook (precisa bypassar RLS). Restante usa anon key + sessão
13. **Validar webhook signature** antes de processar qualquer evento
14. **RLS sempre habilitado.** Toda tabela tem policies (Data Architect define)
15. **CPF criptografado** no banco (pgcrypto ou aplicação)

### Estilização
16. **Tailwind classes apenas.** Sem CSS modules, sem styled-components
17. **CSS variables** para tokens do design system. Dark mode via classe `dark` (default)
18. **`cn()` helper** para merge condicional de classes (clsx + tailwind-merge)
19. **Mobile-first.** Estilos base são mobile. Expandir com `sm:`, `md:`, `lg:`

### Convenções
20. **Arquivos em kebab-case** (`product-card.tsx`, `use-auth.ts`)
21. **Componentes em PascalCase** (`ProductCard`, `CheckoutForm`)
22. **Funções/hooks em camelCase** (`useAuth`, `createOrder`, `formatCurrency`)
23. **Constantes em UPPER_SNAKE_CASE** (`MAX_DOWNLOADS`, `PIX_EXPIRATION_MINUTES`)
24. **Variáveis de ambiente** prefixadas (`NEXT_PUBLIC_` para client, sem prefixo para server)

---

## 10. SEO

| Página | `generateMetadata` | Dados |
|--------|-------------------|-------|
| `/products` | Sim | Título fixo: "RO Store — Mods para Ragnarok Online" |
| `/products/[slug]` | Sim (dinâmico) | Título, descrição e og:image do produto |
| Demais | Sim (estático) | Títulos padrão por seção |

### Sitemap

- `app/sitemap.ts` — gera sitemap.xml dinâmico com todas as URLs de produtos
- `public/robots.txt` — permite crawlers, aponta para sitemap

---

*Arquitetura gerada pelo System Architect em 16/02/2026.*
