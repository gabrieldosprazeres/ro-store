# Backlog — RO Store
**Baseado em:** PRD v2.0, Stories, Design System v1.0, UI Flow v1.0, Architecture v1.0, Data Architecture v1.0
**Versão:** 1.0

---

## Visão Geral

| Sprint | Objetivo | Stories cobertas | Tasks |
|--------|----------|-----------------|-------|
| **1** | Fundação — projeto rodando, auth Discord, design system, banco | US-001, US-003 | 7 |
| **2** | Vitrine — catálogo, filtros, PDP | US-004, US-005, US-006 | 5 |
| **3** | Checkout — pagamento Pix com Asaas, webhook, licença | US-007, US-008, US-010 | 6 |
| **4** | Entrega — download seguro, IP binding, área do cliente | US-009, US-011, US-012, US-013 | 5 |
| **5** | Admin — dashboard, CRUD produtos, pedidos, logs | US-014, US-015, US-016, US-017 | 5 |
| **6** | Finalização — SEO, emails, estados especiais, polish | US-018, US-019 | 4 |
| **Total** | | **18 stories** | **32 tasks** |

---

## Sprint 1: Fundação
**Objetivo:** Projeto Next.js rodando com auth Discord funcional, design system configurado, banco criado com RLS, layouts base renderizando.
**Stories cobertas:** US-001 (Login Discord), US-003 (Perfil com CPF)

---

### Task 1.1: Setup do projeto Next.js
**Tipo:** setup
**Estimativa:** M
**Referências:**
- Arquitetura: Stack (seção 1), Estrutura de Pastas (seção 2)

**Arquivos envolvidos:**
- Criar: todo o projeto via `create-next-app`
- Criar: `.env.local`, `.env.example`
- Criar: `src/lib/validators/env.ts`
- Modificar: `tsconfig.json` (path alias `@/*`)
- Modificar: `package.json` (scripts)

**O que fazer:**
1. Criar projeto Next.js 16 com TypeScript, App Router, Tailwind CSS, ESLint
   ```bash
   npx create-next-app@latest ro-store --typescript --tailwind --eslint --app --src-dir
   ```
2. Instalar dependências do projeto:
   ```
   @supabase/supabase-js @supabase/ssr
   @tanstack/react-query
   react-hook-form @hookform/resolvers zod
   sonner
   recharts
   lucide-react
   resend
   ```
3. Configurar path alias `@/*` → `./src/*` no `tsconfig.json`
4. Criar `.env.example` com todas as variáveis (conforme architecture.md seção 8)
5. Criar `.env.local` a partir do `.env.example`
6. Criar `src/lib/validators/env.ts` com schema zod de validação de env vars
7. Configurar `.gitignore` (incluir `.env.local`, `docs/credentials.md`)

**Resultado esperado:** Projeto roda com `npm run dev` na porta 3000, sem erros.
**Depende de:** —

---

### Task 1.2: Configurar Design System (Tailwind + shadcn/ui)
**Tipo:** config
**Estimativa:** M
**Referências:**
- Design: Tokens (seção 1), paleta, tipografia, espaçamento, border radius, sombras
- Arquitetura: Regras técnicas 16-18

**Arquivos envolvidos:**
- Modificar: `tailwind.config.ts`
- Modificar: `src/styles/globals.css`
- Criar: `components.json` (via shadcn init)
- Criar: `src/lib/utils.ts` (cn helper)

**O que fazer:**
1. Inicializar shadcn/ui:
   ```bash
   npx shadcn@latest init
   ```
   Config: TypeScript, RSC, base color slate, CSS variables, `@/components` path
2. Copiar todos os CSS variables do design-system.md (seção 1.1) para `globals.css` no `:root`
3. Configurar `tailwind.config.ts` com os tokens do design system:
   - Fontes: Inter (sans), JetBrains Mono (mono)
   - Importar fontes via `next/font/google` no root layout
4. Adicionar sombras customizadas no tailwind config (`shadow-glow`)
5. Criar `src/lib/utils.ts` com helper `cn()` (clsx + tailwind-merge) e `formatCurrency()`
6. Instalar componentes shadcn/ui base:
   ```bash
   npx shadcn@latest add button input label badge separator skeleton avatar tooltip sheet dialog table tabs checkbox card dropdown-menu chart
   ```

**Resultado esperado:** Página de teste exibe componentes shadcn com tema dark navy/ciano. Fontes Inter e JetBrains Mono carregam.
**Depende de:** Task 1.1

---

### Task 1.3: Configurar Supabase (banco, enums, tabelas, triggers)
**Tipo:** config
**Estimativa:** G
**Referências:**
- Banco: Data Architecture completo (seções 2-7)

**Arquivos envolvidos:**
- Criar: `supabase/migrations/001_initial_schema.sql`
- Criar: `src/types/database.ts` (gerado)

**O que fazer:**
1. Criar projeto no Supabase Dashboard (se não existir)
2. Configurar env vars no `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`)
3. Executar migration com a seguinte ordem (conforme data-architecture.md seção 10):
   - Habilitar extensão `pgcrypto`
   - Criar enums: `order_status`, `product_category`, `emulator_type`, `user_role`
   - Criar function `fn_update_timestamp()`
   - Criar tabela `profiles` + trigger `updated_at` + trigger `fn_create_profile_on_signup`
   - Criar tabela `products` + trigger `updated_at`
   - Criar tabela `orders` + trigger `updated_at` + trigger `fn_generate_license_on_payment`
   - Criar tabela `licenses` + trigger `updated_at`
   - Criar tabela `downloads`
   - Criar tabela `audit_logs`
   - Criar todos os índices (data-architecture.md seção 7)
   - Habilitar RLS em todas as tabelas
   - Criar todas as RLS policies (data-architecture.md seção 5)
4. Criar Storage buckets: `product-images` (público) e `product-files` (privado) com policies
5. Gerar tipos TypeScript:
   ```bash
   npx supabase gen types typescript --project-id <id> > src/types/database.ts
   ```
6. Salvar o SQL completo em `supabase/migrations/001_initial_schema.sql`

**Resultado esperado:** Todas as tabelas existem no Supabase Dashboard. RLS habilitado. Tipos gerados em `database.ts`.
**Depende de:** Task 1.1

---

### Task 1.4: Configurar Supabase Clients (browser + server)
**Tipo:** config
**Estimativa:** P
**Referências:**
- Arquitetura: Integrações — Supabase (seção 7.3), clients (seção 2)

**Arquivos envolvidos:**
- Criar: `src/lib/supabase/client.ts`
- Criar: `src/lib/supabase/server.ts`
- Criar: `src/lib/supabase/middleware.ts`

**O que fazer:**
1. Criar `src/lib/supabase/client.ts` — client para browser com `createBrowserClient` (@supabase/ssr)
2. Criar `src/lib/supabase/server.ts` — client para Server Components e Server Actions com `createServerClient` (@supabase/ssr) usando cookies
3. Criar `src/lib/supabase/middleware.ts` — helper para refresh de sessão no middleware

**Resultado esperado:** Imports funcionam: `import { createClient } from "@/lib/supabase/client"` e `"@/lib/supabase/server"`.
**Depende de:** Task 1.3

---

### Task 1.5: Implementar Auth Discord + Middleware
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Arquitetura: Autenticação (seção 6), Middleware
- Banco: `profiles` table, trigger `fn_create_profile_on_signup`
- UI Flow: Login (seção 2.1)
- Stories: US-001

**Arquivos envolvidos:**
- Criar: `src/app/(auth)/layout.tsx` (AuthLayout)
- Criar: `src/app/(auth)/login/page.tsx`
- Criar: `src/app/(auth)/callback/route.ts` (OAuth callback)
- Criar: `src/lib/actions/auth.ts` (signInWithDiscord, signOut)
- Criar: `src/hooks/use-auth.ts`
- Criar: `middleware.ts` (root)

**O que fazer:**
1. Configurar Discord OAuth no Supabase Dashboard:
   - Criar app no Discord Developer Portal
   - Configurar redirect URL: `{SUPABASE_URL}/auth/v1/callback`
   - Adicionar Client ID e Secret no Supabase Auth Providers
2. Criar AuthLayout (`src/app/(auth)/layout.tsx`):
   - Card centralizado, fundo `background`, logo no topo
   - Conforme wireframe do ui-flow.md seção 2.1
3. Criar página de login (`src/app/(auth)/login/page.tsx`):
   - Botão "Entrar com Discord" (ícone SVG do Discord + texto)
   - Texto de boas-vindas e aceite de termos
   - Chama Server Action `signInWithDiscord`
4. Criar Server Action `signInWithDiscord` em `src/lib/actions/auth.ts`:
   - Usa `supabase.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo } })`
5. Criar Route Handler de callback (`src/app/(auth)/callback/route.ts`):
   - Troca `code` por sessão com `supabase.auth.exchangeCodeForSession(code)`
   - Redireciona para `/products`
6. Criar middleware (`middleware.ts`):
   - Refresh de sessão em todas as requests
   - Rotas públicas: `/`, `/products`, `/products/*`, `/login`, `/callback`, `/api/webhooks/*`
   - Rotas protegidas: `/checkout/*`, `/account/*` → redirect `/login` se sem sessão
   - Rotas admin: `/admin/*` → verificar role, redirect `/products` se não admin
7. Criar hook `use-auth.ts`:
   - Retorna `user`, `profile`, `isAdmin`, `isLoading`
   - Escuta `onAuthStateChange`
8. Criar Server Action `signOut` em `src/lib/actions/auth.ts`

**Resultado esperado:** Usuário clica "Entrar com Discord" → é redirecionado ao Discord → volta logado → profile criado na tabela. Rotas protegidas redirecionam para login. Admin com role correta acessa `/admin`.
**Depende de:** Task 1.3, Task 1.4
**Critérios de aceite cobertos:** US-001 (todos), US-003 (parcial — profile criado)

---

### Task 1.6: Criar Layouts Base (Store, Checkout, Dashboard)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Design: Componentes organisms (Header, Footer, SidebarNav), templates (seção 2.4)
- UI Flow: Layouts por rota (seção 1), wireframes desktop
- Arquitetura: Route Groups (seção 3)

**Arquivos envolvidos:**
- Criar: `src/app/layout.tsx` (root layout — providers, fonts, metadata)
- Criar: `src/app/(store)/layout.tsx` (StoreLayout)
- Criar: `src/app/(checkout)/layout.tsx` (CheckoutLayout)
- Criar: `src/app/(account)/layout.tsx` (reutiliza StoreLayout)
- Criar: `src/app/(admin)/layout.tsx` (DashboardLayout)
- Criar: `src/components/layouts/header.tsx`
- Criar: `src/components/layouts/footer.tsx`
- Criar: `src/components/layouts/sidebar-nav.tsx`
- Criar: `src/components/layouts/mobile-menu.tsx`

**O que fazer:**
1. Criar root layout (`src/app/layout.tsx`):
   - Import fontes Inter e JetBrains Mono via `next/font/google`
   - Classe `dark` no `<html>` (dark mode default)
   - Providers: TanStack QueryClientProvider, Toaster (sonner)
   - Metadata default: "RO Store — Mods para Ragnarok Online"
2. Criar Header (`src/components/layouts/header.tsx`):
   - Logo (texto ou SVG), nav links (Produtos), Avatar com dropdown (Meus Pedidos, Downloads, Sair)
   - Se não logado: botão "Entrar"
   - Mobile: hambúrguer menu (Sheet)
   - Conforme wireframe ui-flow.md
3. Criar Footer simples (links + copyright)
4. Criar StoreLayout (Header + `<main>` + Footer) — usado em `(store)` e `(account)`
5. Criar CheckoutLayout (logo centralizado + `<main>` sem header/footer)
6. Criar DashboardLayout (SidebarNav + `<main>`):
   - SidebarNav com links: Dashboard, Produtos, Pedidos, Logs (ícones lucide)
   - Mobile: sidebar vira Sheet
   - Conforme wireframe admin ui-flow.md seção 2.8
7. Criar MobileMenu (Sheet com nav links)

**Resultado esperado:** Navegar entre route groups mostra layouts diferentes. Header com avatar funcional. Sidebar admin funcional. Mobile menu abre/fecha. Tema dark aplicado.
**Depende de:** Task 1.2, Task 1.5

---

### Task 1.7: Completar Perfil com CPF
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Stories: US-003
- Banco: `profiles.cpf` (criptografado)
- Arquitetura: `lib/actions/profile.ts`, `lib/validators/auth.ts`

**Arquivos envolvidos:**
- Criar: `src/lib/validators/auth.ts` (CPF schema com validação de dígitos)
- Criar: `src/lib/actions/profile.ts` (updateProfile)
- Criar: `src/components/shared/cpf-input.tsx` (input com máscara)

**O que fazer:**
1. Criar schema zod para CPF em `src/lib/validators/auth.ts`:
   - Máscara: XXX.XXX.XXX-XX
   - Validação dos dígitos verificadores (algoritmo módulo 11)
2. Criar componente `CpfInput` com máscara (formata enquanto digita)
3. Criar Server Action `updateProfile` em `src/lib/actions/profile.ts`:
   - Recebe CPF, valida com zod, criptografa com pgcrypto, salva no banco
4. O CPF será pedido no checkout (Task 3.2) se não estiver preenchido no perfil

**Resultado esperado:** Input de CPF formata automaticamente. Validação rejeita CPFs inválidos. CPF salvo criptografado no banco.
**Depende de:** Task 1.5
**Critérios de aceite cobertos:** US-003 (todos)

---

### **Critério de saída da Sprint 1:**
- [ ] Projeto roda sem erros (`npm run dev`)
- [ ] Tema dark com paleta navy/ciano aplicado
- [ ] Login Discord funciona de ponta a ponta (login → callback → profile criado)
- [ ] Logout funciona
- [ ] Middleware redireciona rotas protegidas para `/login`
- [ ] 4 layouts renderizam corretamente (Store, Auth, Checkout, Dashboard)
- [ ] Header com avatar Discord, footer, sidebar admin visíveis
- [ ] Responsivo: mobile menu funciona
- [ ] Input de CPF com máscara e validação funciona
- [ ] Todas as tabelas existem no Supabase com RLS habilitado

---

## Sprint 2: Vitrine e Catálogo
**Objetivo:** Comprador navega o catálogo, filtra por emulador/tipo, visualiza PDP com galeria, vídeo e tabela de compatibilidade.
**Stories cobertas:** US-004, US-005, US-006

---

### Task 2.1: Listar Produtos na Vitrine
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-004
- Design: ProductCard, ProductGrid, EmptyState
- UI Flow: Vitrine (seção 2.2)
- Arquitetura: Server Component para fetch, `lib/queries/products.ts`

**Arquivos envolvidos:**
- Criar: `src/app/(store)/products/page.tsx`
- Criar: `src/app/(store)/page.tsx` (redirect → /products)
- Criar: `src/components/store/product-card.tsx`
- Criar: `src/components/store/product-grid.tsx`
- Criar: `src/components/store/empty-state.tsx`
- Criar: `src/components/shared/price-tag.tsx`
- Criar: `src/components/shared/compatibility-badge.tsx`

**O que fazer:**
1. Criar página `/products` como Server Component:
   - Busca produtos ativos do Supabase: `supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })`
2. Criar `ProductCard`:
   - Imagem 16:9 (com `next/image`), título, PriceTag, CompatibilityBadges (emulador + tipo)
   - Link para `/products/[slug]`
   - Hover: borda `primary` + `shadow-glow`
   - Conforme wireframe ui-flow.md seção 2.2
3. Criar `ProductGrid`: grid responsivo (1 col mobile, 2 col sm, 3 col lg)
4. Criar `EmptyState`: ícone + mensagem + CTA "Limpar filtros"
5. Criar `PriceTag`: formata centavos → "R$ 49,90"
6. Criar `CompatibilityBadge`: badge com ícone (Server → rAthena, Code → Plugin, etc.)
7. Criar redirect de `/` para `/products`

**Resultado esperado:** Vitrine exibe grid de produtos. Cards com imagem, título, preço e badges. Responsivo. Estado vazio quando sem produtos.
**Depende de:** Task 1.6
**Critérios de aceite cobertos:** US-004 (todos)

---

### Task 2.2: Filtrar Produtos por Emulador e Tipo
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Stories: US-005
- Design: FilterChip, SearchBar
- UI Flow: Filtros na vitrine
- Arquitetura: searchParams para filtros

**Arquivos envolvidos:**
- Modificar: `src/app/(store)/products/page.tsx` (ler searchParams, aplicar filtros)
- Criar: `src/components/store/product-filters.tsx`
- Criar: `src/components/shared/filter-chip.tsx`
- Criar: `src/components/store/search-bar.tsx`

**O que fazer:**
1. Criar `FilterChip`: badge clicável com toggle (ativo/inativo), atualiza URL searchParams
2. Criar `ProductFilters`:
   - Chips de emulador: rAthena, Hercules
   - Chips de tipo: Script NPC, Plugin C++, Visual Mod
   - Scroll horizontal em mobile
3. Criar `SearchBar`: input com ícone de busca, atualiza searchParam `q`
4. Modificar `/products/page.tsx`:
   - Ler `searchParams` (emulator, category, q)
   - Aplicar filtros na query Supabase (`.eq()`, `.ilike()`)
   - Exibir contador de resultados
   - Filtros refletidos na URL (compartilhável)

**Resultado esperado:** Chips filtram produtos em tempo real. URL atualiza com filtros. Contador de resultados visível.
**Depende de:** Task 2.1
**Critérios de aceite cobertos:** US-005 (todos)

---

### Task 2.3: Página do Produto — PDP (Galeria + Info)
**Tipo:** feature
**Estimativa:** G
**Referências:**
- Stories: US-006
- Design: ProductGallery, CompatibilityTable, BuyButton
- UI Flow: PDP (seção 2.3) — mobile e desktop
- Arquitetura: Server Component + generateMetadata

**Subtasks:**
- 2.3.1: Criar page com fetch do produto + generateMetadata (SEO)
- 2.3.2: Criar ProductGallery (carrossel + YouTube embed)
- 2.3.3: Criar CompatibilityTable + ProductInfo
- 2.3.4: Criar BuyButton (client component, link para checkout)

**Arquivos envolvidos:**
- Criar: `src/app/(store)/products/[slug]/page.tsx`
- Criar: `src/components/product/product-gallery.tsx`
- Criar: `src/components/product/product-info.tsx`
- Criar: `src/components/product/compatibility-table.tsx`
- Criar: `src/components/product/buy-button.tsx`

**O que fazer:**
1. Criar página `/products/[slug]` como Server Component:
   - Busca produto por slug: `supabase.from('products').select('*').eq('slug', params.slug).single()`
   - Se não encontrado: `notFound()`
   - `generateMetadata`: title, description, og:title, og:description, og:image
2. Criar `ProductGallery`:
   - Carrossel de imagens com swipe (mobile) ou thumbnails laterais (desktop)
   - Embed YouTube (iframe responsivo) se `video_url` existir
   - Usar `next/image` para otimização
3. Criar `ProductInfo`: título (h1), PriceTag grande, CompatibilityBadges, descrição, instruções de instalação
4. Criar `CompatibilityTable`:
   - Card com borda, bg `card`
   - Linhas: Emulador, Tipo de Instalação, Hexed Date, Requisitos (do `compatibility` JSONB)
5. Criar `BuyButton` (`"use client"`):
   - Botão primário "Comprar — R$ XX,XX"
   - Mobile: fixo no bottom (thumb zone, 44px min height)
   - Desktop: posição estática na coluna direita
   - Link para `/checkout/[slug]`
   - Se não logado: redireciona para `/login?redirect=/checkout/[slug]`
6. Layout responsivo:
   - Mobile: stack vertical (galeria → info → compat → descrição, CTA fixo bottom)
   - Desktop: 2 colunas (galeria 60% | info 40%)

**Resultado esperado:** PDP exibe todas as informações do produto. Galeria funciona com swipe mobile. YouTube embed renderiza. Meta tags dinâmicas para SEO. Botão comprar redireciona corretamente.
**Depende de:** Task 2.1
**Critérios de aceite cobertos:** US-006 (todos)

---

### Task 2.4: Not Found e Error Pages
**Tipo:** feature
**Estimativa:** P
**Referências:**
- UI Flow: Estados especiais (seção 4)
- Arquitetura: `not-found.tsx`, `error.tsx`

**Arquivos envolvidos:**
- Criar: `src/app/not-found.tsx`
- Criar: `src/app/error.tsx`

**O que fazer:**
1. Criar `not-found.tsx`: ícone + "Página não encontrada" + link para vitrine
2. Criar `error.tsx` (`"use client"`): error boundary com mensagem amigável + botão "Tentar novamente" + reset

**Resultado esperado:** URLs inexistentes mostram 404 estilizado. Erros de runtime mostram error boundary.
**Depende de:** Task 1.6

---

### Task 2.5: Seed de Produtos de Teste
**Tipo:** config
**Estimativa:** P
**Referências:**
- Banco: `products` table

**Arquivos envolvidos:**
- Criar: `supabase/seed.sql`

**O que fazer:**
1. Criar `seed.sql` com 4-6 produtos de teste variados:
   - 2 scripts NPC (rAthena, Hercules)
   - 2 plugins C++ (rAthena)
   - 1 visual mod (both)
   - Preços variados (R$ 19,90 a R$ 99,90)
   - Compatibilidade JSON preenchida
   - Imagens placeholder (URLs de imagens públicas de RO)
2. Upload de imagens placeholder no bucket `product-images`
3. Upload de arquivo .zip de teste no bucket `product-files`

**Resultado esperado:** Vitrine mostra produtos de teste. Filtros funcionam com dados variados.
**Depende de:** Task 1.3

---

### **Critério de saída da Sprint 2:**
- [ ] Vitrine exibe grid de produtos com cards estilizados
- [ ] Filtros por emulador e tipo funcionam via URL searchParams
- [ ] Busca por texto funciona
- [ ] PDP exibe galeria de imagens com carrossel
- [ ] PDP exibe embed YouTube (quando produto tem vídeo)
- [ ] Tabela de compatibilidade renderiza dados do JSON
- [ ] Botão "Comprar" redireciona para checkout (ou login se não autenticado)
- [ ] Meta tags dinâmicas no PDP (verificar com `curl` ou DevTools)
- [ ] Responsivo: mobile (1 col) → tablet (2 col) → desktop (3 col)
- [ ] 404 e error pages estilizados
- [ ] Dados de teste no banco para validação

---

## Sprint 3: Checkout e Pagamento
**Objetivo:** Comprador gera Pix via Asaas, paga, sistema confirma pagamento via webhook e gera license key automaticamente.
**Stories cobertas:** US-007, US-008, US-010

---

### Task 3.1: Integrar API Asaas (client + tipos)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Arquitetura: Integrações — Asaas (seção 7.1)

**Arquivos envolvidos:**
- Criar: `src/lib/integrations/asaas/client.ts`
- Criar: `src/lib/integrations/asaas/types.ts`
- Criar: `src/lib/integrations/asaas/webhooks.ts`

**O que fazer:**
1. Criar `client.ts`: fetch wrapper para API Asaas v3
   - Base URL: `https://api.asaas.com/v3` (production) ou `https://sandbox.asaas.com/api/v3` (sandbox)
   - Headers: `access_token: ASAAS_API_KEY`
   - Métodos: `createCustomer()`, `createPixPayment()`, `getPayment()`, `getPixQrCode()`
2. Criar `types.ts`: tipos TypeScript das respostas Asaas (Payment, Customer, PixQrCode, WebhookEvent)
3. Criar `webhooks.ts`: função para validar token do webhook Asaas

**Resultado esperado:** Client Asaas funciona no sandbox. Consegue criar customer e gerar cobrança Pix de teste.
**Depende de:** Task 1.1

---

### Task 3.2: Página de Checkout (formulário + geração Pix)
**Tipo:** feature
**Estimativa:** G
**Referências:**
- Stories: US-007
- Design: CheckoutSummary, CheckoutForm, PixPayment
- UI Flow: Checkout (seção 2.4)
- Arquitetura: Server Action `checkout.ts`

**Subtasks:**
- 3.2.1: Criar página de checkout com resumo do pedido
- 3.2.2: Criar formulário (CPF + termos) com validação
- 3.2.3: Criar Server Action que cria pedido + gera Pix via Asaas
- 3.2.4: Criar componente PixPayment (QR Code + copia-e-cola + timer)

**Arquivos envolvidos:**
- Criar: `src/app/(checkout)/checkout/[slug]/page.tsx`
- Criar: `src/components/checkout/checkout-summary.tsx`
- Criar: `src/components/checkout/checkout-form.tsx`
- Criar: `src/components/checkout/pix-payment.tsx`
- Criar: `src/lib/actions/checkout.ts`
- Criar: `src/lib/actions/orders.ts`
- Criar: `src/lib/validators/checkout.ts`
- Criar: `src/lib/services/audit.ts`
- Criar: `src/hooks/use-countdown.ts`
- Criar: `src/components/shared/copy-button.tsx`

**O que fazer:**
1. Criar schema zod de checkout em `validators/checkout.ts`: CPF (reutilizar), aceite de termos (boolean true)
2. Criar página `/checkout/[slug]`:
   - Server Component: busca produto por slug
   - Se não logado: redirect para login
   - Se produto não existe: notFound()
3. Criar `CheckoutSummary`: imagem pequena + título + preço
4. Criar `CheckoutForm` (`"use client"`):
   - react-hook-form com zod resolver
   - CpfInput (reutilizar Task 1.7) — pré-preenchido se já tem CPF
   - Checkbox obrigatório de termos (texto do PRD)
   - Botão "Pagar com Pix — R$ XX,XX"
   - Submit chama Server Action `createCheckout`
5. Criar Server Action `createCheckout` em `lib/actions/checkout.ts`:
   - Validar input com zod
   - Criar/buscar customer no Asaas (por CPF)
   - Criar cobrança Pix no Asaas
   - Inserir pedido na tabela `orders` (status: pending, payment_id, terms_accepted_at, terms_ip)
   - Registrar audit log (terms.accepted, order.created)
   - Retornar: order ID, QR Code, código copia-e-cola, expiração
6. Criar `PixPayment` (`"use client"`):
   - QR Code (imagem base64 do Asaas) grande (240x240)
   - Código copia-e-cola + CopyButton
   - Timer countdown (use-countdown hook)
   - Layout: conforme wireframe ui-flow.md seção 2.4
7. Criar `CopyButton`: botão ghost que copia texto, mostra feedback "Copiado!"
8. Criar `use-countdown.ts`: hook com setInterval decrementando a cada segundo

**Resultado esperado:** Checkout exibe resumo + formulário. Ao submeter, QR Code Pix aparece com timer. Código copia-e-cola funciona. Pedido criado no banco com status "pending".
**Depende de:** Task 2.3, Task 3.1, Task 1.7
**Critérios de aceite cobertos:** US-007 (todos)

---

### Task 3.3: Webhook Asaas (confirmação de pagamento)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-008
- Arquitetura: Route Handler `api/webhooks/asaas/route.ts`
- Banco: trigger `fn_generate_license_on_payment`

**Arquivos envolvidos:**
- Criar: `src/app/api/webhooks/asaas/route.ts`

**O que fazer:**
1. Criar Route Handler POST em `/api/webhooks/asaas`:
   - Validar token do webhook (header `asaas-access-token` ou body token)
   - Extrair evento do body
   - Se `PAYMENT_CONFIRMED` ou `PAYMENT_RECEIVED`:
     - Buscar pedido pelo `payment_id`
     - Atualizar status para `paid` (trigger gera licença automaticamente)
     - Registrar audit log (`order.paid`)
   - Se `PAYMENT_OVERDUE` ou `PAYMENT_DELETED`:
     - Atualizar status para `cancelled`
     - Registrar audit log (`order.cancelled`)
   - Retornar 200 OK
2. Usar `service_role` key (bypass RLS) para atualizar pedido de qualquer usuário
3. Idempotência: verificar se pedido já foi pago antes de atualizar

**Resultado esperado:** Webhook Asaas atualiza status do pedido. Licença gerada automaticamente via trigger. Audit log registrado.
**Depende de:** Task 3.2
**Critérios de aceite cobertos:** US-008 (todos)

---

### Task 3.4: Polling de Status do Pagamento
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Stories: US-008 (confirmação < 1 min)
- Arquitetura: TanStack Query polling, `hooks/use-payment-status.ts`

**Arquivos envolvidos:**
- Criar: `src/hooks/use-payment-status.ts`
- Criar: `src/components/checkout/payment-status.tsx`

**O que fazer:**
1. Criar `use-payment-status.ts`:
   - useQuery que busca status do pedido por ID
   - `refetchInterval: 3000` (polling a cada 3s)
   - Para de fazer polling quando status ≠ 'pending'
2. Criar `PaymentStatus` (`"use client"`):
   - Estado "Aguardando pagamento..." com animação pulse
   - Quando status = `paid`: redireciona para `/checkout/success?order={id}`

**Resultado esperado:** Após pagamento, status atualiza em menos de 5 segundos na tela. Redireciona automaticamente para confirmação.
**Depende de:** Task 3.3

---

### Task 3.5: Página de Confirmação de Pagamento
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-010 (License Key)
- UI Flow: Confirmação (seção 2.5)

**Arquivos envolvidos:**
- Criar: `src/app/(checkout)/checkout/success/page.tsx`

**O que fazer:**
1. Criar página `/checkout/success`:
   - Server Component: busca pedido + licença pelo order ID (searchParam)
   - Verificar que o pedido pertence ao usuário logado
   - Exibir: ícone sucesso, título produto, valor
   - License key em fonte mono + CopyButton
   - Botão "Fazer Download" (link para `/account/downloads`)
   - Botão secundário "Ir para Meus Downloads"
   - Mensagem "Enviamos os detalhes para seu email"
   - Conforme wireframe ui-flow.md seção 2.5

**Resultado esperado:** Após pagamento, usuário vê confirmação com license key copiável e links para download.
**Depende de:** Task 3.4
**Critérios de aceite cobertos:** US-010 (todos)

---

### Task 3.6: Configurar Asaas Sandbox para Testes
**Tipo:** config
**Estimativa:** P
**Referências:**
- Arquitetura: env vars ASAAS_ENVIRONMENT=sandbox

**Arquivos envolvidos:**
- Modificar: `.env.local` (ASAAS vars)
- Criar: `docs/credentials.md` (credenciais sandbox)

**O que fazer:**
1. Criar conta sandbox no Asaas (sandbox.asaas.com)
2. Gerar API key sandbox
3. Configurar webhook no Asaas apontando para URL pública (usar ngrok ou similar para dev)
4. Documentar credenciais em `docs/credentials.md` (gitignored)
5. Testar fluxo completo no sandbox: criar customer → gerar Pix → simular pagamento → webhook

**Resultado esperado:** Fluxo de pagamento funciona de ponta a ponta no sandbox.
**Depende de:** Task 3.1

---

### **Critério de saída da Sprint 3:**
- [ ] Checkout exibe resumo do pedido + formulário CPF + termos
- [ ] QR Code Pix gerado via Asaas (sandbox)
- [ ] Código copia-e-cola funciona (copia para clipboard)
- [ ] Timer de expiração do Pix visível e funcional
- [ ] Webhook recebe confirmação e atualiza pedido para "paid"
- [ ] License key gerada automaticamente (verificar no banco)
- [ ] Tela de confirmação exibe license key com botão copiar
- [ ] Polling detecta pagamento em menos de 5 segundos
- [ ] Audit logs registrados (order.created, terms.accepted, order.paid)
- [ ] Pedido com status correto no banco (pending → paid)
- [ ] Fluxo completo funciona no sandbox Asaas

---

## Sprint 4: Entrega Digital e Área do Cliente
**Objetivo:** Comprador faz download seguro, vincula IP do servidor, visualiza pedidos e licenças.
**Stories cobertas:** US-009, US-011, US-012, US-013

---

### Task 4.1: Download Seguro com Signed URL
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-009
- Banco: `downloads` table (append-only, audit)
- Arquitetura: Server Action `downloads.ts`

**Arquivos envolvidos:**
- Criar: `src/lib/actions/downloads.ts`
- Criar: `src/components/account/download-button.tsx`

**O que fazer:**
1. Criar Server Action `generateDownloadUrl` em `lib/actions/downloads.ts`:
   - Verificar que o pedido pertence ao usuário e status = 'paid'
   - Contar downloads existentes: `SELECT COUNT(*) FROM downloads WHERE order_id = ?`
   - Se >= 5: retornar erro "Limite de downloads atingido"
   - Gerar Signed URL do Supabase Storage (10 minutos de validade)
   - Inserir registro em `downloads` (order_id, user_id, ip_address, user_agent)
   - Registrar audit log (download.completed)
   - Retornar URL
2. Criar `DownloadButton` (`"use client"`):
   - Exibe downloads restantes (X/5)
   - Ao clicar: chama Server Action, abre URL em nova aba
   - Se limite atingido: botão desabilitado + mensagem "Contate suporte pelo Discord"

**Resultado esperado:** Download funciona via Signed URL. Contagem atualiza. Limite de 5 respeitado. Log registrado.
**Depende de:** Task 3.3
**Critérios de aceite cobertos:** US-009 (todos)

---

### Task 4.2: IP Binding (vincular IP à licença)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-011
- Banco: `licenses` (bound_ip, ip_changed_at)
- Arquitetura: Server Action `licenses.ts`, `lib/validators/license.ts`

**Arquivos envolvidos:**
- Criar: `src/lib/actions/licenses.ts`
- Criar: `src/lib/validators/license.ts`
- Criar: `src/components/account/ip-binding-form.tsx`

**O que fazer:**
1. Criar schema zod para IP em `validators/license.ts`: validar formato IPv4
2. Criar Server Action `updateBoundIp` em `lib/actions/licenses.ts`:
   - Verificar que a licença pertence ao usuário
   - Se `ip_changed_at` existe e < 30 dias: retornar erro com data da próxima alteração
   - Atualizar `bound_ip` e `ip_changed_at`
   - Registrar audit log (license.ip_changed)
3. Criar `IpBindingForm` (`"use client"`):
   - Input de IP com validação
   - Se IP já vinculado: exibir IP atual + data da próxima alteração
   - Se bloqueado (< 30 dias): input desabilitado + mensagem
   - Botão salvar com confirmação

**Resultado esperado:** Cliente vincula IP ao produto. Alteração bloqueada por 30 dias. Audit log registrado.
**Depende de:** Task 3.5
**Critérios de aceite cobertos:** US-011 (todos)

---

### Task 4.3: Página Meus Pedidos
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Stories: US-012
- Design: OrderRow, StatusBadge
- UI Flow: Meus Pedidos (seção 2.6)

**Arquivos envolvidos:**
- Criar: `src/app/(account)/account/page.tsx` (redirect → /account/orders)
- Criar: `src/app/(account)/account/orders/page.tsx`
- Criar: `src/components/account/order-list.tsx`
- Criar: `src/components/account/order-row.tsx`
- Criar: `src/components/shared/status-badge.tsx`

**O que fazer:**
1. Criar `StatusBadge`: badge com cor semântica (paid=green, pending=warning, cancelled=destructive)
2. Criar `OrderRow`: produto (título snapshot), data, valor formatado, StatusBadge
3. Criar `OrderList`: lista de OrderRows, ordenado por mais recente
4. Criar página `/account/orders` como Server Component:
   - Busca pedidos do usuário: `supabase.from('orders').select('*').eq('user_id', userId).order('created_at', { ascending: false })`
5. Tabs de navegação: [Pedidos] [Downloads] — reutilizar entre as duas páginas

**Resultado esperado:** Lista de pedidos com status colorido. Ordenados por data. Tabs funcionam.
**Depende de:** Task 1.6
**Critérios de aceite cobertos:** US-012 (todos)

---

### Task 4.4: Página Meus Downloads
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-013
- Design: LicenseCard
- UI Flow: Meus Downloads (seção 2.7)

**Arquivos envolvidos:**
- Criar: `src/app/(account)/account/downloads/page.tsx`
- Criar: `src/components/account/license-card.tsx`

**O que fazer:**
1. Criar página `/account/downloads` como Server Component:
   - Busca pedidos pagos + licenças + contagem de downloads:
     ```
     supabase.from('orders')
       .select('*, licenses(*), products(title, slug), downloads(count)')
       .eq('user_id', userId)
       .eq('status', 'paid')
     ```
2. Criar `LicenseCard`:
   - Título do produto (link para PDP)
   - License key em mono + CopyButton
   - IpBindingForm (reutilizar Task 4.2)
   - DownloadButton com contador (reutilizar Task 4.1)
   - Conforme wireframe ui-flow.md seção 2.7
3. Tabs reutilizados da Task 4.3

**Resultado esperado:** Todos os produtos comprados listados com license key, IP binding e download.
**Depende de:** Task 4.1, Task 4.2, Task 4.3
**Critérios de aceite cobertos:** US-013 (todos)

---

### Task 4.5: Empty States da Área do Cliente
**Tipo:** feature
**Estimativa:** P
**Referências:**
- UI Flow: Estados especiais (seção 4)

**Arquivos envolvidos:**
- Modificar: `src/app/(account)/account/orders/page.tsx`
- Modificar: `src/app/(account)/account/downloads/page.tsx`

**O que fazer:**
1. Pedidos vazio: "Você ainda não fez nenhuma compra." + botão "Explorar produtos →"
2. Downloads vazio: mesma mensagem + botão
3. Pix expirado: mensagem + botão "Gerar novo Pix" (na página de checkout)
4. Download esgotado: mensagem + botão "Abrir Discord" (link externo)

**Resultado esperado:** Todas as telas lidam com estados vazios/edge cases.
**Depende de:** Task 4.3, Task 4.4

---

### **Critério de saída da Sprint 4:**
- [ ] Download funciona via Signed URL (abre em nova aba)
- [ ] Contador de downloads atualiza (X/5)
- [ ] Limite de 5 downloads bloqueado corretamente
- [ ] IP binding funciona (salva IP, exibe atual)
- [ ] Alteração de IP bloqueada por 30 dias
- [ ] Lista de pedidos exibe todos os pedidos com status correto
- [ ] Lista de downloads exibe licenças com key copiável
- [ ] Tabs Pedidos/Downloads funcionam
- [ ] Empty states exibidos quando sem dados
- [ ] Audit logs registrados para downloads e IP changes

---

## Sprint 5: Painel Admin
**Objetivo:** Admin gerencia produtos (CRUD), visualiza dashboard de vendas, acompanha pedidos e logs de auditoria.
**Stories cobertas:** US-014, US-015, US-016, US-017

---

### Task 5.1: Dashboard de Vendas
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-014
- Design: StatsCard, SalesChart
- UI Flow: Dashboard admin (seção 2.8)

**Arquivos envolvidos:**
- Criar: `src/app/(admin)/admin/page.tsx` (redirect → /admin/dashboard)
- Criar: `src/app/(admin)/admin/dashboard/page.tsx`
- Criar: `src/components/admin/stats-card.tsx`
- Criar: `src/components/admin/sales-chart.tsx`
- Criar: `src/components/shared/page-header.tsx`

**O que fazer:**
1. Criar `StatsCard`: número grande + label + ícone (lucide). 4 cards: Total vendas (R$), Pedidos, Clientes, Ticket médio
2. Criar `SalesChart`: gráfico de área (recharts) — vendas ao longo do tempo (últimos 30 dias)
3. Criar página `/admin/dashboard` como Server Component:
   - Query agregada para stats: total de vendas, contagem de pedidos pagos, clientes únicos, ticket médio
   - Query para gráfico: vendas agrupadas por dia (últimos 30 dias)
   - Tabela de últimos pedidos (5 mais recentes)
4. Criar `PageHeader`: título + descrição reutilizável
5. Layout: 4 stats cards em grid (2x2 mobile, 4x1 desktop) + gráfico + tabela recentes

**Resultado esperado:** Dashboard mostra métricas reais. Gráfico renderiza. Últimos pedidos listados.
**Depende de:** Task 1.6
**Critérios de aceite cobertos:** US-014 (todos)

---

### Task 5.2: CRUD de Produtos
**Tipo:** feature
**Estimativa:** G
**Referências:**
- Stories: US-015
- Design: ProductForm, ImageUpload
- UI Flow: Produtos admin (seção 2.9)
- Arquitetura: Server Actions `products.ts`

**Subtasks:**
- 5.2.1: Criar lista de produtos com tabela
- 5.2.2: Criar formulário de produto (new + edit)
- 5.2.3: Criar upload de imagens e arquivo
- 5.2.4: Criar Server Actions de CRUD

**Arquivos envolvidos:**
- Criar: `src/app/(admin)/admin/products/page.tsx`
- Criar: `src/app/(admin)/admin/products/new/page.tsx`
- Criar: `src/app/(admin)/admin/products/[id]/edit/page.tsx`
- Criar: `src/components/admin/product-form.tsx`
- Criar: `src/components/admin/image-upload.tsx`
- Criar: `src/lib/actions/products.ts`
- Criar: `src/lib/validators/product.ts`

**O que fazer:**
1. Criar schema zod para produto em `validators/product.ts`: title, slug (auto-gerado do title), description, price (em reais, converter pra centavos), category, emulator, compatibility, video_url, is_active
2. Criar lista de produtos (`/admin/products`):
   - Tabela com colunas: Título, Preço, Categoria, Emulador, Status, Ações (editar/excluir)
   - Botão "+ Novo Produto"
3. Criar `ProductForm` (`"use client"`):
   - react-hook-form + zod resolver
   - Campos: título, slug (auto-gerado, editável), descrição (textarea), preço (R$ com máscara), categoria (select), emulador (select), compatibilidade (campos dinâmicos), URL vídeo YouTube
   - ImageUpload: arrastar ou clicar, preview, upload para bucket `product-images`
   - Upload de arquivo: selecionar .zip/.dll, upload para bucket `product-files`
   - Toggle ativo/inativo
4. Criar `ImageUpload` (`"use client"`):
   - Drag & drop ou click to upload
   - Preview da imagem
   - Upload para Supabase Storage (`product-images`)
   - Retorna URL pública
5. Criar Server Actions em `lib/actions/products.ts`:
   - `createProduct`: valida, gera slug, insere no banco, audit log
   - `updateProduct`: valida, atualiza no banco, audit log
   - `deleteProduct`: soft delete (is_active = false), audit log
   - `revalidatePath('/products')` após cada mutation
6. Página de edição: busca produto por ID, pré-preenche formulário

**Resultado esperado:** Admin cria, edita e desativa produtos. Upload de imagens e arquivo funciona. Lista atualiza após mudanças.
**Depende de:** Task 5.1
**Critérios de aceite cobertos:** US-015 (todos)

---

### Task 5.3: Gestão de Pedidos (Admin)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-016
- UI Flow: Admin pedidos

**Arquivos envolvidos:**
- Criar: `src/app/(admin)/admin/orders/page.tsx`
- Criar: `src/app/(admin)/admin/orders/[id]/page.tsx`
- Criar: `src/components/admin/orders-table.tsx`

**O que fazer:**
1. Criar lista de pedidos (`/admin/orders`):
   - Tabela: Cliente (email/discord), Produto, Valor, Status, Data
   - Filtro por status (tabs ou select)
   - Ordenação por data (mais recente primeiro)
2. Criar detalhe do pedido (`/admin/orders/[id]`):
   - Dados do comprador: email, CPF (decriptado), discord username
   - Dados do pedido: produto, valor, status, payment_id Asaas
   - Licença: license key, bound IP
   - Downloads: lista de downloads (IP, data, user agent)
   - Audit logs relacionados ao pedido
   - Link para o produto

**Resultado esperado:** Admin vê todos os pedidos, filtra por status, acessa detalhes completos incluindo dados do comprador e logs.
**Depende de:** Task 5.1
**Critérios de aceite cobertos:** US-016 (todos)

---

### Task 5.4: Logs de Auditoria (Admin)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-017
- Design: AuditLogTable
- UI Flow: Admin logs (seção 2.10)

**Arquivos envolvidos:**
- Criar: `src/app/(admin)/admin/logs/page.tsx`
- Criar: `src/components/admin/audit-log-table.tsx`

**O que fazer:**
1. Criar página `/admin/logs`:
   - Tabela: Data/Hora, Usuário (email), Ação, IP, Detalhes (JSONB expandível)
   - Filtros: por usuário (search), por ação (select), por período (date range)
   - Paginação (20 logs por página)
   - Ordenação: mais recente primeiro
2. Detalhes expandíveis: clicar na linha expande e mostra metadata JSONB formatado

**Resultado esperado:** Admin visualiza todos os logs com filtros. Paginação funciona. Dados expandíveis.
**Depende de:** Task 5.1
**Critérios de aceite cobertos:** US-017 (todos)

---

### Task 5.5: Proteção de Rotas Admin
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Arquitetura: Middleware (seção 6), role admin

**Arquivos envolvidos:**
- Modificar: `middleware.ts` (se não coberto na Task 1.5)
- Criar: `src/app/(admin)/layout.tsx` (verificação extra de role)

**O que fazer:**
1. Garantir que middleware bloqueia `/admin/*` para role ≠ admin
2. No DashboardLayout: verificação server-side extra — buscar profile e checar role
3. Se não admin: redirect para `/products` com toast "Acesso não autorizado"
4. Definir seu usuário como admin no banco: `UPDATE profiles SET role = 'admin' WHERE id = '<seu-id>'`

**Resultado esperado:** Apenas admin acessa `/admin/*`. Outros usuários são redirecionados.
**Depende de:** Task 1.5

---

### **Critério de saída da Sprint 5:**
- [ ] Dashboard exibe métricas reais (vendas, pedidos, clientes, ticket médio)
- [ ] Gráfico de vendas renderiza com dados dos últimos 30 dias
- [ ] Admin cria produto com imagens e arquivo upload
- [ ] Admin edita produto (formulário pré-preenchido)
- [ ] Admin desativa produto (soft delete)
- [ ] Produto desativado não aparece na vitrine
- [ ] Lista de pedidos com filtro por status funciona
- [ ] Detalhe do pedido mostra dados do comprador + licença + downloads
- [ ] Logs de auditoria com filtros e paginação funciona
- [ ] Rotas admin bloqueadas para não-admin

---

## Sprint 6: Finalização (SEO, Emails, Polish)
**Objetivo:** MVP completo e polido — SEO, emails transacionais, edge cases tratados, responsividade validada.
**Stories cobertas:** US-018, US-019

---

### Task 6.1: SEO (Sitemap, Robots, Meta Tags)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-018
- Arquitetura: SEO (seção 10)

**Arquivos envolvidos:**
- Criar: `src/app/sitemap.ts`
- Criar: `public/robots.txt`
- Modificar: `src/app/layout.tsx` (metadata default)
- Verificar: `src/app/(store)/products/[slug]/page.tsx` (generateMetadata já feita na Task 2.3)

**O que fazer:**
1. Criar `sitemap.ts`: gera sitemap.xml dinâmico com URLs de todos os produtos ativos
2. Criar `robots.txt`: Allow all, referencia sitemap
3. Verificar metadata default no root layout (title template, description, og:image default)
4. Verificar que PDP tem generateMetadata dinâmico (título, descrição, og:image do produto)
5. Adicionar `<link rel="canonical">` nas páginas de produto

**Resultado esperado:** Sitemap.xml gerado com todos os produtos. Meta tags presentes em todas as páginas. Google pode indexar.
**Depende de:** Task 2.3
**Critérios de aceite cobertos:** US-018 (todos)

---

### Task 6.2: Emails Transacionais (Resend)
**Tipo:** feature
**Estimativa:** M
**Referências:**
- Stories: US-019
- Arquitetura: Integrações — Resend (seção 7.2)

**Arquivos envolvidos:**
- Criar: `src/lib/integrations/resend/client.ts`
- Criar: `src/lib/integrations/resend/templates.ts`
- Modificar: `src/app/api/webhooks/asaas/route.ts` (enviar email após pagamento)

**O que fazer:**
1. Criar client Resend em `lib/integrations/resend/client.ts`: inicializa com `RESEND_API_KEY`
2. Criar templates de email em `templates.ts`:
   - **Confirmação de compra:** nome do produto, license key, link para downloads, valor pago
   - **Lembrete Pix pendente:** nome do produto, valor, link para checkout (enviar após 15 min)
3. Modificar webhook Asaas: após confirmar pagamento, chamar `sendPurchaseConfirmationEmail()`
4. Para lembrete: usar Edge Function com cron ou implementar via Server Action com delay (simplificar no MVP — pode ser manual ou future feature)

**Resultado esperado:** Email de confirmação enviado após pagamento com license key e link.
**Depende de:** Task 3.3
**Critérios de aceite cobertos:** US-019 (parcial — confirmação de compra. Lembrete pode ser v2)

---

### Task 6.3: Loading States e Skeletons
**Tipo:** feature
**Estimativa:** P
**Referências:**
- Design: Padrões de interação (seção 4.3)

**Arquivos envolvidos:**
- Criar: `src/app/(store)/products/loading.tsx`
- Criar: `src/app/(store)/products/[slug]/loading.tsx`
- Criar: `src/app/(account)/account/orders/loading.tsx`
- Criar: `src/app/(account)/account/downloads/loading.tsx`
- Criar: `src/app/(admin)/admin/dashboard/loading.tsx`

**O que fazer:**
1. Criar `loading.tsx` para cada rota principal com Skeleton components:
   - Vitrine: grid de card skeletons
   - PDP: skeleton de galeria + info
   - Pedidos/Downloads: skeleton de lista
   - Dashboard: skeleton de stats + gráfico
2. Botões com estado loading: spinner inline + disabled + texto "Processando..."

**Resultado esperado:** Todas as páginas mostram skeleton enquanto carregam. Sem flash de conteúdo vazio.
**Depende de:** Task 2.1, Task 4.3, Task 5.1

---

### Task 6.4: Revisão de Responsividade e Polish
**Tipo:** fix
**Estimativa:** M
**Referências:**
- Design: Breakpoints (seção 4.5), regras mobile-first

**Arquivos envolvidos:**
- Modificar: diversos componentes conforme necessário

**O que fazer:**
1. Testar todas as páginas em viewports: 375px (mobile), 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
2. Verificar:
   - Touch targets >= 44px em mobile
   - CTAs na thumb zone em mobile
   - Grids adaptam corretamente (1→2→3 colunas)
   - Tabelas admin ficam legíveis em mobile (ou scroll horizontal)
   - Sidebar admin vira Sheet em mobile
   - Checkout layout clean em todos os tamanhos
3. Ajustar espaçamentos, tamanhos de fonte e alinhamentos conforme necessário
4. Verificar contraste (WCAG AA) em todos os textos
5. Toasts: top-right desktop, top-center mobile

**Resultado esperado:** Todas as páginas responsivas e utilizáveis em todos os tamanhos. Sem overflow, sem texto cortado, sem botões inacessíveis.
**Depende de:** todas as tasks anteriores

---

### **Critério de saída da Sprint 6 (QA Final do MVP):**
- [ ] Sitemap.xml acessível e lista todos os produtos
- [ ] Meta tags dinâmicas no PDP (verificar com og:image debugger)
- [ ] Email de confirmação enviado após pagamento (verificar inbox)
- [ ] Loading skeletons em todas as páginas principais
- [ ] Responsivo em 375px, 640px, 768px, 1024px, 1280px
- [ ] Touch targets >= 44px em mobile
- [ ] Toasts funcionam para sucesso e erro
- [ ] Fluxo completo funciona: login → vitrine → PDP → checkout → Pix → confirmação → download → IP binding
- [ ] Admin: criar produto → aparecer na vitrine → vender → ver no dashboard
- [ ] Logs de auditoria registram todas as ações críticas
- [ ] Sem erros no console
- [ ] Build de produção (`npm run build`) sem erros

---

## Cobertura de Stories

| Story | Sprint | Tasks |
|-------|--------|-------|
| US-001 Login Discord | 1 | 1.5 |
| US-003 Perfil CPF | 1 | 1.7 |
| US-004 Listar Produtos | 2 | 2.1 |
| US-005 Filtrar Produtos | 2 | 2.2 |
| US-006 PDP | 2 | 2.3 |
| US-007 Checkout Pix | 3 | 3.1, 3.2, 3.6 |
| US-008 Webhook Pagamento | 3 | 3.3, 3.4 |
| US-010 License Key | 3 | 3.5 |
| US-009 Download Seguro | 4 | 4.1 |
| US-011 IP Binding | 4 | 4.2 |
| US-012 Meus Pedidos | 4 | 4.3 |
| US-013 Meus Downloads | 4 | 4.4 |
| US-014 Dashboard Admin | 5 | 5.1 |
| US-015 CRUD Produtos | 5 | 5.2 |
| US-016 Gestão Pedidos | 5 | 5.3 |
| US-017 Logs Auditoria | 5 | 5.4 |
| US-018 SEO | 6 | 6.1 |
| US-019 Emails | 6 | 6.2 |

**Cobertura: 18/18 stories (100%)**

---

*Backlog gerado pelo agente Backlog em 16/02/2026.*
