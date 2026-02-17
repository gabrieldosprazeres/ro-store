# PRD: RO Store — Loja de Mods para Ragnarok Online
**Status:** Aprovado
**Versão:** 2.0 (revisado pelo PO)

## Problema

Administradores de servidores privados de Ragnarok Online precisam comprar scripts, plugins e mods, mas o mercado atual é informal (Discord, fóruns) e gera desconfiança: código que não funciona, vendedores que somem, zero garantia de compatibilidade. Do lado do vendedor, a gestão manual de entregas e o risco de pirataria/chargeback tornam a operação insustentável.

**A RO Store resolve isso** com uma loja especializada que automatiza entrega, comprova compatibilidade técnica e protege ambos os lados com licenciamento e logs de auditoria.

## Personas

### Comprador (Admin de Servidor)
- **Dores:** Medo de código bugado, dificuldade de instalação, vendedor sumindo após pagamento
- **Necessidade:** Entrega imediata, compatibilidade comprovada com emulador (rAthena/Hercules), suporte pós-venda

### Administrador da Loja (Gabriel)
- **Dores:** Chargeback, pirataria de scripts, gestão manual de entregas via Discord
- **Necessidade:** Automação total de entrega, proteção jurídica contra reembolso indevido, dashboard de vendas

> **Nota:** A RO Store é uma **loja própria** (single-vendor). Não é marketplace multi-vendedor. Apenas o administrador cadastra e vende produtos.

## MVP — O que entra

### 1. Autenticação
- Login exclusivo via **Discord OAuth** (canal principal da comunidade RO — todo admin de servidor tem Discord)
- Perfil do usuário com CPF (necessário para emissão de cobrança Pix)

### 2. Catálogo de Produtos (Vitrine + PDP)
- Listagem de produtos com imagem, nome, preço, categoria
- Filtro por **emulador** (rAthena, Hercules) e **tipo** (Script NPC, Plugin C++, Visual Mod)
- **Página de produto (PDP)** com:
  - Galeria de imagens + embed de vídeo YouTube (demonstração)
  - **Tabela de Compatibilidade:** emulador suportado, tipo de instalação, requisitos do cliente (hexed date)
  - Descrição detalhada e instruções de instalação

### 3. Checkout e Pagamento
- **Gateway:** Asaas (API REST, Pix a 0% de taxa) — alternativa: Mercado Pago (0,49%)
- **Método:** Somente **Pix** no MVP (QR Code dinâmico + código copia-e-cola)
- **Webhook:** Confirmação automática de pagamento em tempo real
- **Dados obrigatórios:** CPF no checkout (exigência para geração de cobrança)
- **Proteção legal:** Checkbox obrigatório: *"Declaro que este é um produto digital de consumo imediato e estou ciente de que, após o download ou visualização da licença, não cabe direito de arrependimento conforme Art. 49 §único do CDC"*

### 4. Entrega Digital e Licenciamento
- **Cofre de arquivos:** Bucket privado no Supabase Storage (arquivos nunca expostos publicamente)
- **Download seguro:** Signed URLs com validade de 10 minutos, limite de 5 downloads por compra
- **License Key:** Hash único gerado automaticamente após confirmação de pagamento
- **IP Binding:** Cliente informa o IP do servidor onde instalará o script. Alteração permitida 1x a cada 30 dias (self-service)

### 5. Área do Cliente
- **Meus Pedidos:** Lista de compras com status (pendente, pago, cancelado)
- **Meus Downloads:** Acesso aos produtos comprados com botão de download e license key
- **Gestão de IP:** Campo para vincular/alterar IP do servidor

### 6. Painel Admin
- **Dashboard:** Resumo de vendas (total, por período, por produto)
- **Gestão de Produtos:** CRUD completo (criar, editar, excluir produtos, upload de arquivos)
- **Gestão de Pedidos:** Visualizar pedidos, status de pagamento, dados do comprador
- **Logs de Auditoria:** Registro de downloads (quem, quando, qual IP) — essencial para disputas de chargeback

### 7. SEO Básico
- SSR do Next.js para indexação
- Meta tags dinâmicas por produto (Open Graph, título, descrição)
- Sitemap.xml gerado automaticamente

### 8. Notificações
- **Email transacional** (via Supabase ou Resend):
  - Confirmação de compra com license key
  - Lembrete de pagamento Pix pendente (após 15 min)
- **Toast** (sonner) para feedback em tempo real na UI

## Fora do MVP — O que fica pra depois

| Feature | Motivo |
|---------|--------|
| **Boleto bancário** | Público gamer paga com Pix. Boleto é B2B/PJ, demanda baixa no início |
| **Cartão de crédito** | Adiciona complexidade (tokenização, chargeback real). Pix resolve 80%+ |
| **Multi-vendedor (marketplace)** | Exige split de pagamento, moderação, dashboard por vendedor. Complexidade desproporcional pro início |
| **Versionamento/Changelog na PDP** | Importante mas não bloqueia a primeira venda. Pode ser adicionado como texto na descrição por enquanto |
| **Navegação facetada (filtros múltiplos simultâneos)** | Com poucos produtos, filtro simples por categoria/emulador resolve |
| **Sistema de reviews/avaliações** | Sem volume de compradores, reviews ficam vazias e prejudicam a percepção |
| **Cupons de desconto** | Feature de retenção, não de aquisição. Não é prioridade no lançamento |
| **Email/Senha** | Discord é onde a comunidade está. 100% do público-alvo tem Discord. Adicionar email/senha só se houver demanda real |
| **Google OAuth** | Genérico, sem relevância para a comunidade RO |
| **Migração para Banco Inter** | Quando o volume justificar a complexidade do mTLS |

## Fluxo Principal

```
1. Comprador acessa a loja (via Discord ou busca orgânica)
2. Navega pelo catálogo, filtra por emulador/tipo
3. Abre a página do produto → vê demo em vídeo, tabela de compatibilidade
4. Clica em "Comprar" → é redirecionado ao checkout
   - Se não logado: login via Discord ou email
   - Informa CPF (se não cadastrado)
   - Aceita termos de produto digital
5. Gera QR Code Pix → paga pelo app do banco
6. Webhook confirma pagamento (< 1 min)
7. Sistema gera License Key automaticamente
8. Comprador é redirecionado para "Meus Downloads"
   - Vê a license key
   - Faz download do arquivo (Signed URL, 10 min)
   - Informa o IP do servidor para binding
9. Admin vê a venda no dashboard + log de auditoria registrado
```

## Requisitos Técnicos

### Stack
| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 16 (App Router, Server Components, SSR) |
| Backend/Banco | Supabase (PostgreSQL + RLS) |
| Auth | Supabase Auth (Discord OAuth) |
| Estilização | Tailwind CSS + shadcn/ui (tema dark "gamer") |
| Estado servidor | TanStack React Query |
| Formulários | react-hook-form + zod |
| Toasts | sonner |
| Ícones | lucide-react |
| Pagamento | Asaas API (Pix) |
| Storage | Supabase Storage (bucket privado) |
| Email | Resend ou Supabase (transacional) |

### Modelo de Dados

```
profiles
├── id (uuid, FK auth.users)
├── email (text)
├── full_name (text)
├── cpf (text, encrypted)
├── discord_username (text)
├── role (enum: customer, admin)
├── created_at, updated_at

products
├── id (uuid)
├── title (text)
├── slug (text, unique)
├── description (text)
├── price (numeric)
├── category (enum: script_npc, plugin_cpp, visual_mod)
├── emulator (enum: rathena, hercules, both)
├── compatibility (jsonb) — { hexed_date, install_type, requirements }
├── images (text[]) — URLs do Supabase Storage (público)
├── video_url (text) — YouTube embed
├── file_path (text) — path no bucket privado
├── is_active (boolean)
├── created_at, updated_at

orders
├── id (uuid)
├── user_id (uuid, FK profiles)
├── product_id (uuid, FK products)
├── status (enum: pending, paid, cancelled, refunded)
├── amount (numeric)
├── payment_id (text) — ID da cobrança no Asaas
├── payment_method (text) — "pix"
├── terms_accepted_at (timestamptz)
├── terms_ip (text) — IP no momento do aceite
├── created_at, updated_at

licenses
├── id (uuid)
├── order_id (uuid, FK orders)
├── license_key (text, unique)
├── bound_ip (text)
├── ip_changed_at (timestamptz)
├── created_at

downloads
├── id (uuid)
├── order_id (uuid, FK orders)
├── user_id (uuid, FK profiles)
├── ip_address (text)
├── user_agent (text)
├── downloaded_at (timestamptz)

audit_logs
├── id (uuid)
├── user_id (uuid)
├── action (text)
├── details (jsonb)
├── ip_address (text)
├── created_at
```

### RLS Policies (resumo)
- `profiles`: usuário só lê/edita o próprio perfil. Admin lê todos
- `products`: leitura pública (vitrine). CRUD apenas admin
- `orders`: usuário só vê seus pedidos. Admin vê todos
- `licenses`: usuário só vê suas licenças. Admin vê todas
- `downloads`: insert permitido para dono do pedido. Select: admin apenas
- `audit_logs`: insert via service_role. Select: admin apenas

## Critérios de Aceite do MVP

1. Usuário cria conta e faz login via Discord OAuth
2. Usuário navega o catálogo e filtra por emulador e tipo de produto
3. Usuário visualiza PDP com imagens, vídeo e tabela de compatibilidade
4. Usuário gera Pix, paga, e o sistema confirma pagamento em menos de 1 minuto (webhook)
5. Após pagamento, download é liberado automaticamente e license key é exibida
6. Comprador consegue vincular IP do servidor à licença
7. Admin cadastra/edita/remove produtos pelo painel
8. Admin visualiza dashboard de vendas e logs de auditoria (quem baixou, qual IP)
9. Páginas de produto são indexáveis pelo Google (SSR + meta tags)
10. Emails transacionais são enviados (confirmação de compra + license key)

## Riscos e Mitigação

| Risco | Probabilidade | Impacto | Mitigação |
|-------|:---:|:---:|-----------|
| Pirataria (vazamento de scripts) | Alta | Alto | Vender binários compilados (.dll) quando possível. IP Lock obrigatório. Limite de downloads (5x). Logs de auditoria |
| Chargeback / disputa de pagamento | Média | Alto | Pix não tem chargeback nativo. Logs de IP + aceite de termos + audit trail completo. Descritor claro na fatura |
| Asaas instável / fora do ar | Baixa | Alto | Monitorar status da API. Ter Mercado Pago como fallback documentado (não implementado, mas pronto pra trocar) |
| Baixo volume inicial | Alta | Médio | Foco em SEO + divulgação em comunidades Discord de RO. Custo operacional baixo (Supabase free tier + Asaas 0%) |
| Supabase free tier atingir limite | Baixa | Médio | Monitorar uso. Upgrade para Pro ($25/mês) quando necessário |

## Política de Reembolso

- **Não há reembolso** após download do arquivo ou visualização da license key (produto digital de consumo imediato, Art. 49 CDC)
- Exceção: produto comprovadamente diferente do anunciado (compatibilidade errada). Neste caso, reembolso manual pelo admin via Asaas
- Todos os aceites de termos são registrados com IP e timestamp no `audit_logs`

---

*PRD revisado e aprovado pelo PO em 16/02/2026.*
*Próximo passo: gerar user stories priorizadas.*
