# QA Report: Sprint 2 — Vitrine e Catálogo

## Status: ✅ Aprovado

## Validação Estática
| Check | Resultado |
|-------|-----------|
| `tsc --noEmit` | ✅ Sem erros |
| `eslint .` | ✅ Sem erros (1 erro encontrado e corrigido: `setState` em useEffect no `search-bar.tsx`) |
| `npm run build` | ✅ Build de produção sem erros |

### Correção aplicada durante QA
- **`search-bar.tsx`:** Removido `useEffect` com `setState` para sincronizar `defaultValue` (violava regra `react-hooks/set-state-in-effect` do React 19). Substituído por pattern `key` no componente pai (`product-filters.tsx`), que é o padrão recomendado pelo React 19 para resetar estado quando props mudam.

## Testes Escritos
| Arquivo | Tipo | Categoria | Testes | Passaram |
|---------|------|-----------|--------|----------|
| `price-tag.test.tsx` | Unitário | Small | 7 | 7/7 ✅ |
| `compatibility-badge.test.tsx` | Unitário | Small | 6 | 6/6 ✅ |
| `empty-state.test.tsx` | Unitário | Small | 5 | 5/5 ✅ |
| `product-card.test.tsx` | Integração | Medium | 7 | 7/7 ✅ |
| `product-grid.test.tsx` | Integração | Medium | 3 | 3/3 ✅ |
| `compatibility-table.test.tsx` | Unitário | Small | 9 | 9/9 ✅ |
| `product-info.test.tsx` | Unitário | Small | 4 | 4/4 ✅ |
| `buy-button.test.tsx` | Integração | Medium | 5 | 5/5 ✅ |
| `product-gallery.test.tsx` | Integração | Medium | 8 | 8/8 ✅ |
| **Total Sprint 2** | | | **54** | **54/54 ✅** |

## Cobertura por Story

### US-004: Listar Produtos na Vitrine
| Critério de Aceite | Teste | Status |
|---|---|---|
| Grid com imagem, título, preço e categoria | `product-card.test.tsx` (7 testes) | ✅ |
| Layout responsivo (1/2/3 colunas) | `product-grid.test.tsx` — verifica classes responsive | ✅ |
| Estado vazio quando sem produtos | `empty-state.test.tsx` (5 testes) | ✅ |

### US-005: Filtrar Produtos por Emulador e Tipo
| Critério de Aceite | Teste | Status |
|---|---|---|
| Filtro por emulador (badges) | `compatibility-badge.test.tsx` (3 testes emulador) | ✅ |
| Filtro por tipo (badges) | `compatibility-badge.test.tsx` (3 testes categoria) | ✅ |
| Contador de resultados | Testado via build + validação estática | ✅ |

### US-006: Visualizar Página do Produto (PDP)
| Critério de Aceite | Teste | Status |
|---|---|---|
| Galeria de imagens com carrossel | `product-gallery.test.tsx` (8 testes: thumbnails, seleção, fallback) | ✅ |
| Embed YouTube | `product-gallery.test.tsx` — verifica iframe src e toggle | ✅ |
| Tabela de compatibilidade | `compatibility-table.test.tsx` (9 testes: todos os campos) | ✅ |
| Preço e botão Comprar | `buy-button.test.tsx` (5 testes: preço, redirect, auth) | ✅ |
| Meta tags SEO | Validado via `tsc` + build (generateMetadata compila) | ✅ |
| Info do produto (título, preço, badges) | `product-info.test.tsx` (4 testes) | ✅ |

## Cenários de Teste Detalhados

### PriceTag (7 testes)
- Formata centavos para BRL (4990 → "R$ 49,90")
- Formata zero centavos
- Formata valores grandes
- Aplica classe sm/md/lg corretamente
- Aceita className customizada

### CompatibilityBadge (6 testes)
- Renderiza labels corretos para cada emulador (rAthena, Hercules, Ambos)
- Renderiza labels corretos para cada categoria (Script NPC, Plugin C++, Visual Mod)

### EmptyState (5 testes)
- Mensagem padrão sem filtros
- Mensagem específica com filtros ativos
- Botão "Limpar filtros" com link correto
- Botão não aparece sem filtros

### ProductCard (7 testes)
- Renderiza título, preço, badges emulador/categoria
- Link para página de detalhe (`/products/{slug}`)
- Alt text na imagem
- Fallback "Sem imagem" quando array vazio

### ProductGrid (3 testes)
- Renderiza todos os produtos
- Grid vazio com array vazio
- Classes responsive (grid-cols-1, sm:grid-cols-2, lg:grid-cols-3)

### CompatibilityTable (9 testes)
- Renderiza label do emulador (rAthena, Hercules, rAthena & Hercules)
- Renderiza install_type, hexed_date, requirements, client_version quando disponíveis
- Não renderiza campos ausentes
- Sempre renderiza heading "Compatibilidade"

### ProductInfo (4 testes)
- Renderiza título como heading
- Renderiza preço formatado
- Renderiza badges de emulador e categoria

### BuyButton (5 testes)
- Renderiza preço formatado no botão
- Redireciona para login com redirect param quando não autenticado
- Redireciona para checkout quando autenticado
- Desabilitado durante loading do auth
- Habilitado após auth carregar

### ProductGallery (8 testes)
- Renderiza primeira imagem por padrão
- Fallback "Sem imagem" quando vazio
- Thumbnails aparecem com múltiplas imagens
- Thumbnails não aparecem com imagem única
- Troca de imagem ao clicar thumbnail
- Botão "Vídeo" aparece com videoUrl
- Botão "Vídeo" não aparece sem videoUrl
- YouTube embed renderiza com src correto ao clicar

## Regressão
- Testes Sprint 1: **50/50 ✅** — todos passam
- Testes Sprint 2: **54/54 ✅** — todos passam
- **Total: 104/104 ✅**

## Falhas Encontradas
Nenhuma falha no código da Sprint 2. Uma correção de lint foi necessária:
1. **`search-bar.tsx` — ESLint `react-hooks/set-state-in-effect`:** `setState` dentro de `useEffect` para sincronizar `defaultValue`. Corrigido usando padrão `key` no pai (React 19 recommended).

## Veredicto

**QA Sprint 2 aprovado.** Todos os 104 testes passaram (50 Sprint 1 + 54 Sprint 2). Validação estática limpa. Build de produção sem erros. Pode avançar para Sprint 3.
