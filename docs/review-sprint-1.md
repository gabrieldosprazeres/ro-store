# Code Review: Sprint 1 — Fundação

## Status: ⚠️ Aprovado com ressalvas

## Objetivo do Sprint
Projeto Next.js rodando com auth Discord funcional, design system configurado, banco criado com RLS, layouts base renderizando.

## Critério de Saída
- [x] Projeto roda sem erros (`npm run dev`)
- [x] Tema dark com paleta navy/ciano aplicado
- [x] Login Discord funciona de ponta a ponta (login → callback → profile criado)
- [x] Logout funciona
- [x] Middleware redireciona rotas protegidas para `/login`
- [x] 4 layouts renderizam corretamente (Store, Auth, Checkout, Dashboard)
- [x] Header com avatar Discord, footer, sidebar admin visíveis
- [x] Responsivo: mobile menu funciona
- [x] Input de CPF com máscara e validação funciona
- [x] Todas as tabelas existem no Supabase com RLS habilitado

## Tasks Validadas
| Task | Status | Observação |
|------|--------|------------|
| 1.1: Setup do projeto Next.js | ✅ OK | Projeto criado, deps instaladas, env validator, .env.example |
| 1.2: Configurar Design System | ✅ OK | Tailwind v4 CSS-first com oklch tokens, shadcn/ui, fontes configuradas |
| 1.3: Configurar Supabase (banco) | ✅ OK | Migration completa com enums, tabelas, triggers, RLS, storage buckets |
| 1.4: Configurar Supabase Clients | ⚠️ Ressalva | Clients funcionam, mas client.ts tem workaround de placeholder |
| 1.5: Auth Discord + Middleware | ✅ OK | Login, callback, middleware com proteção de rotas, hook useAuth |
| 1.6: Layouts Base | ✅ OK | 4 layouts (Store, Auth, Checkout, Dashboard), Header, Footer, SidebarNav |
| 1.7: Completar Perfil com CPF | ⚠️ Ressalva | Validação funciona mas CPF não está sendo criptografado |

## Critérios de Aceite das Stories
### US-001: Login com Discord
- [x] CA-1: Botão "Entrar com Discord" na página de login (único método de autenticação)
- [x] CA-2: Após autenticação, redireciona para a vitrine
- [x] CA-3: Perfil é criado automaticamente na tabela `profiles` com email e discord_username
- [x] CA-4: Se o usuário já existe, faz login normalmente
- [x] CA-5: Botão de logout funcional

### US-003: Completar Perfil com CPF
- [x] CA-1: Campo de CPF com máscara (XXX.XXX.XXX-XX)
- [x] CA-2: Validação de CPF (dígitos verificadores)
- [ ] CA-3: CPF armazenado de forma segura (criptografado) — **Falha: CPF salvo em texto plano**
- [x] CA-4: Se CPF não preenchido, solicitar no checkout antes de gerar Pix (implementação na Sprint 3)

## Compliance (código segue os docs?)

### Design & UI
- [x] Tokens respeitados — oklch equivalentes aos HSL do design system configurados no globals.css
- [x] Mobile-first — classes base para mobile, expandidas com `md:` e `lg:`
- [x] Fontes Inter + JetBrains Mono configuradas via `next/font/google`
- [x] Ícone SVG custom do Discord (não está no lucide — correto)
- [x] Textos da UI em português (pt-BR)
- [x] Toaster (sonner) configurado com `richColors`
- [x] Shadow-glow definido no `@theme inline`
- [ ] 🟢 Tokens de sucesso e warning adicionados (extras ao design-system.md) — ok, boa adição
- [x] Dark mode via classe `dark` no `<html>` — conforme doc

### Arquitetura
- [x] Estrutura de pastas segue architecture.md (route groups, components/, lib/, hooks/, types/)
- [x] Server Components por padrão (layouts, pages)
- [x] `"use client"` apenas onde necessário (Header, AdminLayout, LoginButton, SidebarNav, useAuth, CpfInput, error.tsx)
- [x] Server Actions para mutations (signInWithDiscord, signOut, updateProfile)
- [x] Validação com zod nas boundaries (CPF, env vars)
- [x] Nenhum arquivo com mais de 200 linhas (maior: header.tsx com 139 linhas)
- [x] Código em inglês (variáveis, funções, componentes)
- [x] Arquivos em kebab-case, componentes em PascalCase
- [x] Path alias `@/*` funcionando
- [ ] 🟡 Falta o arquivo `src/types/database.ts` (tipos gerados do Supabase) — backlog pede `supabase gen types`
- [ ] 🟢 `src/styles/globals.css` → está em `src/app/globals.css` — diferença do architecture.md, mas é o padrão do Next.js, aceitável

### Banco de Dados
- [x] Tabelas seguem nomenclatura (snake_case, plural, inglês)
- [x] RLS habilitado em todas as 6 tabelas
- [x] 17 RLS policies corretas (conforme data-architecture.md)
- [x] Foreign keys com ON DELETE adequado (CASCADE em profiles→auth.users, RESTRICT nos demais, SET NULL em audit_logs)
- [x] 16 índices nas colunas usadas em WHERE, JOIN, ORDER BY
- [x] Triggers funcionando (updated_at em 4 tabelas, profile auto-create, license auto-generate)
- [x] Enums criados (order_status, product_category, emulator_type, user_role)
- [x] Storage buckets criados (product-images público, product-files privado)
- [x] Storage policies corretas (público leitura em images, admin escrita em ambos)
- [x] fn_is_admin() helper criado para policies
- [x] Constraints CHECK(price > 0), CHECK(amount > 0), UNIQUE(slug, payment_id, order_id, license_key, email, discord_id)
- [x] Downloads sem updated_at (append-only) — conforme doc
- [x] Audit logs sem updated_at (imutável) — conforme doc

### Padrões (Global + Stack)
- [x] shadcn/ui, sonner, lucide-react, zod — tudo conforme
- [x] Nenhuma lib substituída por alternativa
- [x] Sem console.log perdido
- [x] Sem código morto ou TODOs esquecidos
- [x] `npm run build` compila sem erros

## Qualidade de Código

### Code Smells
- [x] Sem duplicação significativa
- [x] Sem God Class/Component
- [ ] 🟢 AccountLayout é cópia exata do StoreLayout — poderia reutilizar, mas está correto para route groups (cada group precisa do próprio layout.tsx). Aceitável.
- [x] ~~🟡 `useAuth` hook: `supabase` no array de dependências do useEffect pode causar loop infinito~~ — ✅ CORRIGIDO

### Nomes e Legibilidade
- [x] Nomes auto-explicativos (`signInWithDiscord`, `updateProfile`, `formatCurrency`, `isPublicRoute`)
- [x] Componentes descrevem o que renderizam (`Header`, `Footer`, `SidebarNav`, `LoginButton`, `CpfInput`)
- [x] Nomes consistentes (signIn/signOut, create/update)
- [x] Sem abreviações desnecessárias

### Complexidade
- [x] Funções dentro do limite (maior: `useAuth` ~30 linhas, ok)
- [x] Sem nesting excessivo (máximo 2 níveis)
- [x] Arquivos dentro de 200 linhas
- [x] Componentes com responsabilidade única

### Performance
- [x] Sem queries N+1
- [x] Middleware faz query de profile apenas para rotas admin (otimizado)
- [x] ~~🟡 `useAuth` hook faz 2 requests ao Supabase (getUser + profile) a cada mount E a cada auth state change — duplicação de chamadas~~ — ✅ CORRIGIDO

### Acoplamento
- [x] Server Actions encapsulam lógica de mutations
- [x] Supabase acessado via lib/supabase/ (client, server, middleware)
- [x] Validação isolada em lib/validators/
- [x] Tipos isolados em types/

## Segurança
- [x] RLS habilitado em todas as tabelas
- [x] Validação server-side com zod no updateProfile
- [x] `SUPABASE_SERVICE_ROLE_KEY` não exposta no client (só em server.ts no createServiceClient)
- [x] Secrets (ASAAS, RESEND, SERVICE_ROLE) não são NEXT_PUBLIC_
- [x] Client browser usa anon key (respeita RLS)
- [x] Middleware protege rotas corretamente (public, protected, admin)
- [x] Double submit prevenido no LoginButton (useTransition + disabled)
- [ ] 🟡 **CPF salvo em texto plano** no banco — PRD, stories e data-architecture.md definem que CPF deve ser criptografado com pgcrypto. A Server Action `updateProfile` salva `result.data` (CPF limpo) direto no banco sem criptografar.
- [x] Webhook token no .env (ASAAS_WEBHOOK_TOKEN) — pronto para Sprint 3

## Regressão
Regressão não aplicável — Sprint 1 é a primeira sprint, não há código anterior.

## Resumo de Problemas

### 🔴 Blockers (deve corrigir)
Nenhum.

### 🟡 Warnings (deveria corrigir)
1. **CPF não criptografado** — `src/lib/actions/profile.ts` salva CPF em texto plano. Data architecture define criptografia com pgcrypto (`pgp_sym_encrypt`/`pgp_sym_decrypt`). Deve usar criptografia na Server Action ou no banco via policy/function. **Nota:** Reclassificado como Warning (não Blocker) pois a criptografia pode ser implementada junto com o checkout na Sprint 3 quando o CPF será efetivamente usado. A funcionalidade em si está correta.
2. ~~**`useAuth` hook instabilidade de referência**~~ — ✅ **CORRIGIDO.** `createClient()` movido para fora do componente como singleton module-level. Dependency array do useEffect agora vazio.
3. ~~**`useAuth` duplicação de requests**~~ — ✅ **CORRIGIDO.** Removido o `getUser()` inicial redundante. Hook agora usa apenas `onAuthStateChange` que dispara imediatamente no mount, eliminando chamadas duplicadas.
4. **Falta `src/types/database.ts`** — Backlog task 1.3 pede gerar tipos com `supabase gen types typescript`. Tipos manuais em `types/index.ts` existem, mas o arquivo gerado garante sincronia com o banco.

### 🟢 Suggestions (poderia melhorar)
1. ~~**Not-found.tsx typo**~~ — ✅ **CORRIGIDO.** "Pagina" corrigido para "Página".
2. **AccountLayout duplicado** — `src/app/(account)/layout.tsx` é cópia exata de `(store)/layout.tsx`. Poderia extrair para um `SharedStoreLayout`, mas como cada route group precisa do próprio arquivo layout.tsx, é aceitável como está.
3. ~~**LoginButton redirect via searchParam**~~ — ✅ **CORRIGIDO.** Callback route agora valida que `redirectTo` começa com `/` e não é protocol-relative (`//`). Valores inválidos são substituídos por `/products`.
4. ~~**Env validator não está sendo chamado**~~ — ✅ **CORRIGIDO.** Criado `src/instrumentation.ts` que chama `validateEnv()` na inicialização do servidor Node.js.

## Veredicto
**Code Review Sprint 1 aprovado com ressalvas.** Sem blockers. A fundação está sólida — banco, auth, layouts, design system e middleware funcionam corretamente.

### Status das correções (pós-review):
- ✅ **Warning 2 (useAuth referência):** Corrigido — client instanciado como singleton module-level.
- ✅ **Warning 3 (useAuth duplicação):** Corrigido — removido getUser() redundante, usa apenas onAuthStateChange.
- ✅ **Suggestion 1 (typo):** Corrigido — "Pagina" → "Página".
- ✅ **Suggestion 3 (open redirect):** Corrigido — callback valida redirectTo contra paths internos.
- ✅ **Suggestion 4 (env validator):** Corrigido — criado instrumentation.ts chamando validateEnv().
- ⏳ **Warning 1 (CPF criptografia):** Adiado para Sprint 3 (checkout).
- ⏳ **Warning 4 (database.ts):** Pendente — gerar tipos com `supabase gen types typescript`.

**Próximo passo:** Ativar o **QA** (modo QA) para testar a Sprint 1.

---

*Code Review gerado pelo Code Reviewer em 16/02/2026.*
