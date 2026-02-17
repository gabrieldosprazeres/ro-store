# Code Review: Sprint 2 — Vitrine e Catálogo

## Status: ⚠️ Aprovado com ressalvas

## Objetivo do Sprint
Comprador navega o catálogo, filtra por emulador/tipo, visualiza PDP com galeria, vídeo e tabela de compatibilidade.

## Critério de Saída
- [x] Vitrine exibe grid de produtos com cards estilizados
- [x] Filtros por emulador e tipo funcionam via URL searchParams
- [x] Busca por texto funciona
- [x] PDP exibe galeria de imagens com carrossel
- [x] PDP exibe embed YouTube (quando produto tem vídeo)
- [x] Tabela de compatibilidade renderiza dados do JSON
- [x] Botão "Comprar" redireciona para checkout (ou login se não autenticado)
- [x] Meta tags dinâmicas no PDP (generateMetadata com og:title, og:description, og:image)
- [x] Responsivo: mobile (1 col) → tablet (2 col) → desktop (3 col)
- [x] 404 e error pages estilizados (Sprint 1 — já existiam)
- [x] Dados de teste no banco para validação (5 produtos seed)

## Tasks Validadas
| Task | Status | Observação |
|------|--------|------------|
| 2.1: Listar Produtos na Vitrine | ✅ OK | Grid, cards, badges, preço, empty state |
| 2.2: Filtrar Produtos por Emulador e Tipo | ✅ OK | Chips toggle, busca com debounce, URL searchParams |
| 2.3: Página do Produto — PDP | ✅ OK | Galeria, info, compatibilidade, buy button, SEO |
| 2.4: Not Found e Error Pages | ✅ OK | Já existiam da Sprint 1 |
| 2.5: Seed de Produtos de Teste | ✅ OK | 5 produtos variados inseridos |

## Critérios de Aceite das Stories

### US-004: Listar Produtos na Vitrine
- [x] Grid de produtos com imagem, título, preço e categoria
- [x] Produtos inativos não aparecem (`.eq('is_active', true)`)
- [x] Ordenação padrão: mais recentes primeiro (`.order('created_at', { ascending: false })`)
- [x] Layout responsivo (mobile-first: 1 → 2 → 3 colunas)

### US-005: Filtrar Produtos por Emulador e Tipo
- [x] Filtro por emulador: rAthena, Hercules
- [x] Filtro por tipo: Script NPC, Plugin C++, Visual Mod
- [x] Filtros aplicados via query params (URL compartilhável)
- [x] Contador de resultados atualizado ao filtrar

### US-006: Visualizar Página do Produto (PDP)
- [x] Galeria de imagens com carrossel (thumbnails + seleção)
- [x] Embed de vídeo YouTube (se cadastrado)
- [x] Tabela de compatibilidade: emulador, tipo de instalação, hexed date, requisitos
- [x] Descrição completa com whitespace-pre-line
- [x] Preço e botão "Comprar" destacados
- [x] Meta tags para SEO (título, descrição, Open Graph)

## Compliance (código segue os docs?)

### Design & UI
- [x] Tokens respeitados — cores via CSS variables, sem hardcoded
- [x] Mobile-first — estilos base são mobile, expandem com `sm:`, `lg:`
- [x] Hover state — ProductCard com `hover:border-primary hover:shadow-glow` ✅
- [x] Imagens 16:9 — `aspect-video` nos cards e galeria
- [x] Ícones corretos — Server (emulador), Code (plugin), ScrollText (script), Palette (visual)
- [x] Fontes — Inter (UI) + JetBrains Mono (config) no root layout
- [x] Empty state com CTA "Limpar filtros" quando sem resultados com filtros
- [x] UI em português (pt-BR) — "Comprar", "Buscar mods...", "Compatibilidade", "Descrição"

### Arquitetura
- [x] Estrutura de pastas conforme Architect (`components/store/`, `components/product/`, `components/shared/`)
- [x] Server/Client Components corretos — pages e grids são server, gallery/filters/search/buy-button são client
- [x] Um componente por arquivo, kebab-case nos nomes
- [x] Props tipadas com interfaces
- [x] Nenhum arquivo acima de 200 linhas (maior: product-gallery.tsx com 99 linhas)
- [x] `next/image` utilizado para otimização de imagens
- [x] `generateMetadata` no PDP com og:title, og:description, og:image
- [x] QueryClientProvider configurado no root layout

### Banco de Dados
- [x] Queries usam `createClient()` do server (Server Components)
- [x] Filtros via `.eq()`, `.ilike()`, `.or()` — corretos
- [x] Seed com 5 produtos variados cobrindo todos os tipos e emuladores

## Qualidade de Código

### Code Smells
- [x] Sem duplicação significativa
- [x] Componentes com responsabilidade única
- [x] Sem código morto ou console.log

### Nomes e Legibilidade
- [x] Nomes auto-explicativos: `ProductCard`, `ProductGrid`, `EmptyState`, `BuyButton`, `CompatibilityTable`
- [x] Consistência nos nomes: `product-*` para PDP, `product-*` para store
- [x] Funções descritivas: `getProduct()`, `handleClick()`, `toggleFilter()`, `updateSearch()`

### Complexidade
- [x] Funções dentro do limite (todas < 20 linhas de lógica)
- [x] Parâmetros ≤ 3 em todos os componentes
- [x] Sem indentação excessiva (máximo 2 níveis)

### Performance
- [x] Sem queries N+1 — fetch único no page com `.select('*')`
- [x] `next/image` com `sizes` adequados para cada contexto
- [x] SearchBar com debounce 400ms — evita queries desnecessárias
- [ ] 🟡 **Warning 1:** Vitrine busca todos os produtos sem paginação (`products/page.tsx`). Funciona bem para MVP com poucos produtos, mas precisará de `.range()` ou infinite scroll quando o catálogo crescer

### Acoplamento
- [x] Supabase acessado apenas nas pages (Server Components) — componentes recebem dados via props
- [x] `formatCurrency` e `cn` são funções puras em `utils.ts`
- [x] BuyButton usa `useAuth` e `useRouter` (acoplamento aceitável para client component)

## Segurança
- [x] Queries server-side via `createClient()` do server — respeitam RLS
- [x] BuyButton verifica autenticação antes de redirecionar para checkout
- [x] Callback route (Sprint 1) já protege contra open redirect
- [x] Sem secrets expostos no client
- [ ] 🟢 **Suggestion 1:** PDP chama `getProduct()` duas vezes — uma no `generateMetadata` e outra no `ProductPage`. O Next.js faz deduplificação automática de fetch, mas como estamos usando Supabase client (não `fetch`), a deduplificação pode não ocorrer. Para o MVP isso é aceitável (2 queries rápidas por slug), mas pode ser otimizado com `cache()` do React no futuro.

## Regressão
Sprint 2 modificou o root layout (`src/app/layout.tsx`) para adicionar o `QueryProvider`. Verificação:
- [x] Root layout mantém fonts, metadata, Toaster — tudo intacto
- [x] `QueryProvider` envolve `children` corretamente
- [x] Build compila sem erros
- [x] 50 testes da Sprint 1 continuam passando

## Resumo de Problemas

### 🔴 Blockers (deve corrigir)
Nenhum.

### 🟡 Warnings (deveria corrigir)
1. **Vitrine sem paginação** (`products/page.tsx`) — Busca todos os produtos ativos sem `.range()` ou `limit`. Aceitável para MVP com ~5 produtos, mas adicionar paginação quando o catálogo crescer.

### 🟢 Suggestions (poderia melhorar)
1. **Dupla chamada `getProduct()` no PDP** — `generateMetadata` e `ProductPage` ambos chamam `getProduct(slug)`. Considerar usar `React.cache()` para garantir deduplificação.

## Veredicto

**Code Review Sprint 2 aprovado.** 0 blockers, 1 warning (paginação — não urgente para MVP), 1 suggestion. Pode avançar para o QA.

Próximo passo: ativar o **QA** (modo QA) para escrever e rodar os testes da Sprint 2. Posso continuar?
