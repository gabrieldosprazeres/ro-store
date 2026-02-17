# Design System — RO Store
**Baseado no:** PRD v2.0
**Direção visual:** Dark gaming (Blue/Cyan)
**Versão:** 1.0

---

## 1. Design Tokens

### 1.1. Paleta de Cores (CSS Variables — HSL)

```css
/* === DARK MODE (padrão) === */
:root {
  /* Backgrounds */
  --background: 220 14% 8%;           /* #0f1419 — page background */
  --card: 220 12% 12%;                /* #1a1f27 — cards, panels */
  --popover: 220 12% 12%;             /* same as card */
  --muted: 220 12% 16%;               /* #222933 — muted backgrounds, disabled */

  /* Foregrounds */
  --foreground: 210 20% 96%;          /* #f1f5f9 — primary text */
  --card-foreground: 210 20% 96%;
  --popover-foreground: 210 20% 96%;
  --muted-foreground: 215 15% 58%;    /* #838ea0 — secondary text, placeholders */

  /* Brand */
  --primary: 200 90% 55%;             /* #19b8ff — main CTA, links, highlights */
  --primary-foreground: 220 14% 8%;   /* dark text on primary */
  --accent: 190 85% 48%;              /* #12c9d6 — secondary accent, hover states */
  --accent-foreground: 220 14% 8%;

  /* Semantic */
  --destructive: 0 84% 60%;           /* #ef4444 — errors, delete */
  --destructive-foreground: 0 0% 100%;
  --success: 142 71% 45%;             /* #22c55e — success, paid */
  --success-foreground: 0 0% 100%;
  --warning: 38 92% 50%;              /* #f59e0b — warnings, pending */
  --warning-foreground: 220 14% 8%;

  /* UI Elements */
  --border: 220 12% 18%;              /* #272e38 — borders, dividers */
  --input: 220 12% 18%;               /* input borders */
  --ring: 200 90% 55%;                /* focus ring = primary */

  /* Sidebar (admin) */
  --sidebar-background: 220 14% 6%;   /* #0b0f14 — darker than page */
  --sidebar-foreground: 210 20% 96%;
  --sidebar-border: 220 12% 14%;
  --sidebar-accent: 200 90% 55%;
  --sidebar-accent-foreground: 220 14% 8%;
  --sidebar-muted: 215 15% 58%;

  /* Misc */
  --radius: 0.5rem;                   /* default border-radius */
  --chart-1: 200 90% 55%;             /* primary blue */
  --chart-2: 190 85% 48%;             /* accent teal */
  --chart-3: 142 71% 45%;             /* green */
  --chart-4: 38 92% 50%;              /* orange */
  --chart-5: 270 70% 60%;             /* purple */
}
```

### 1.2. Paleta Semântica (resumo visual)

| Token | Cor | Uso |
|-------|-----|-----|
| `background` | Navy escuro `#0f1419` | Fundo da página |
| `card` | Navy médio `#1a1f27` | Cards, modais, dropdowns |
| `primary` | Ciano `#19b8ff` | CTAs, links, badges ativos |
| `accent` | Teal `#12c9d6` | Hovers, destaques secundários |
| `success` | Verde `#22c55e` | Status "pago", confirmações |
| `warning` | Âmbar `#f59e0b` | Status "pendente", alertas |
| `destructive` | Vermelho `#ef4444` | Erros, exclusão, status "cancelado" |
| `foreground` | Branco frio `#f1f5f9` | Texto principal |
| `muted-foreground` | Cinza azulado `#838ea0` | Texto secundário, placeholders |
| `border` | Navy claro `#272e38` | Bordas, separadores |

### 1.3. Tipografia

| Uso | Fonte | Peso | Tamanho |
|-----|-------|------|---------|
| **Headlines (h1)** | Inter | Bold (700) | 2rem (32px) / mobile: 1.5rem (24px) |
| **Section titles (h2)** | Inter | SemiBold (600) | 1.5rem (24px) / mobile: 1.25rem (20px) |
| **Subtitles (h3)** | Inter | SemiBold (600) | 1.25rem (20px) / mobile: 1.125rem (18px) |
| **Body** | Inter | Regular (400) | 1rem (16px) |
| **Body small** | Inter | Regular (400) | 0.875rem (14px) |
| **Caption** | Inter | Medium (500) | 0.75rem (12px) |
| **Code / License Key** | JetBrains Mono | Regular (400) | 0.875rem (14px) |
| **Price** | Inter | Bold (700) | 1.5rem (24px) |
| **Badge** | Inter | Medium (500) | 0.75rem (12px) |

**Regra:** Hierarquia visual com peso + cor, não só tamanho. Títulos em `foreground` (branco), subtexto em `muted-foreground` (cinza), destaques em `primary` (ciano).

### 1.4. Espaçamento

Escala de **4px** (seguindo Tailwind):

| Token | Valor | Uso |
|-------|-------|-----|
| `1` | 4px | Gap mínimo entre ícone e texto |
| `2` | 8px | Padding interno de badges |
| `3` | 12px | Gap entre elementos inline |
| `4` | 16px | Padding de cards mobile, gap de grid |
| `5` | 20px | Padding de inputs |
| `6` | 24px | Padding de cards desktop |
| `8` | 32px | Gap entre seções |
| `10` | 40px | Margin entre blocos |
| `12` | 48px | Padding de containers |
| `16` | 64px | Spacing entre seções de página |

### 1.5. Border Radius

| Token | Valor | Uso |
|-------|-------|-----|
| `sm` | 0.375rem (6px) | Badges, tags |
| `md` | 0.5rem (8px) | Botões, inputs (padrão) |
| `lg` | 0.75rem (12px) | Cards, modais |
| `xl` | 1rem (16px) | Cards grandes, containers |

### 1.6. Sombras

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);                 /* badges, buttons */
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);                  /* cards */
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);                /* modais, dropdowns */
--shadow-glow: 0 0 20px rgba(25, 184, 255, 0.15);           /* hover glow em cards de produto */
```

---

## 2. Componentes (Atomic Design)

### 2.1. Atoms (shadcn/ui — sem customização pesada)

| Componente | Variantes | Notas |
|------------|-----------|-------|
| **Button** | `default` (primary bg), `secondary` (card bg), `outline` (border), `ghost` (transparente), `destructive` | Touch target: min 44px height em mobile |
| **Input** | Default, com ícone, com máscara (CPF) | Border: `border`, focus: `ring` (glow ciano) |
| **Label** | Default | `muted-foreground`, 14px |
| **Badge** | `default` (primary), `secondary` (muted), `outline`, `destructive`, `success`, `warning` | Badges customizados para emulador e tipo |
| **Separator** | Horizontal, vertical | Cor: `border` |
| **Skeleton** | Default | Shimmer sobre `muted` bg |
| **Avatar** | Com imagem (Discord), fallback com iniciais | Usado no header (foto do Discord) |
| **Tooltip** | Default | Info de compatibilidade, license key |

### 2.2. Molecules (shadcn + composição)

| Componente | Composição | Uso |
|------------|-----------|-----|
| **SearchBar** | `Input` + `Button` (ícone search) | Busca na vitrine |
| **PriceTag** | Texto formatado (R$ XX,XX) com estilo `price` | PDP e cards |
| **CompatibilityBadge** | `Badge` com ícone + texto | "rAthena", "Plugin C++", "Hexed 2021-11-03" |
| **StatusBadge** | `Badge` com cor semântica | "Pago" (green), "Pendente" (warning), "Cancelado" (destructive) |
| **EmptyState** | Ícone + título + descrição + CTA | "Nenhum produto encontrado", "Nenhum pedido" |
| **CopyButton** | `Button` ghost + ícone clipboard | Copiar license key, código Pix |
| **FilterChip** | `Badge` clicável com toggle | Filtros de emulador/tipo na vitrine |

### 2.3. Organisms (custom)

| Componente | Composição | Notas |
|------------|-----------|-------|
| **Header** | Logo + Nav + `Avatar` (Discord) + Menu | Sticky top. Mobile: hambúrguer menu |
| **Footer** | Links + copyright | Simples, 1 linha em mobile |
| **ProductCard** | Thumbnail + título + `PriceTag` + `CompatibilityBadge`(s) + CTA | Hover: `shadow-glow` (glow ciano sutil). Imagem 16:9 |
| **ProductGallery** | Carrossel de imagens + embed YouTube | Mobile: swipe horizontal. Desktop: thumbnails laterais |
| **CompatibilityTable** | Tabela/grid com emulador, tipo, hexed, requisitos | Card com borda `border`, bg `card` |
| **CheckoutSummary** | Produto + preço + termos + CTA Pix | Layout clean, sem distrações |
| **PixPayment** | QR Code + código copia-e-cola + timer | Componente central do checkout |
| **LicenseCard** | License key (mono) + `CopyButton` + IP binding + downloads restantes | Área "Meus Downloads" |
| **OrderRow** | Produto + data + valor + `StatusBadge` | Lista de pedidos |
| **StatsCard** | Número grande + label + ícone + trend | Dashboard admin (total vendas, etc.) |
| **AuditLogRow** | Timestamp + usuário + ação + IP | Tabela de logs |
| **ProductForm** | Formulário completo de CRUD de produto | Admin: react-hook-form + zod |
| **SidebarNav** | Links de navegação + ícones + badge de notificação | Admin dashboard |

### 2.4. Templates (Layouts)

| Template | Estrutura | Uso |
|----------|----------|-----|
| **StoreLayout** | `Header` + `<main>` + `Footer` | Vitrine, PDP, área do cliente |
| **CheckoutLayout** | Logo centralizado + `<main>` (sem header/footer) | Checkout — foco na conversão |
| **DashboardLayout** | `SidebarNav` + `<main>` com header interno | Painel admin |
| **AuthLayout** | Logo + card centralizado | Página de login Discord |

---

## 3. Iconografia

- **Biblioteca:** lucide-react (padrão de todos os projetos)
- **Tamanho padrão:** 20px (5) em UI, 16px (4) em badges/inline
- **Cor:** herda do texto (`currentColor`)

### Ícones-chave do projeto

| Contexto | Ícone | lucide-react |
|----------|-------|-------------|
| Download | Seta para baixo | `Download` |
| Licença/Key | Chave | `Key` |
| Pix/Pagamento | QR Code | `QrCode` |
| Carrinho/Comprar | Sacola | `ShoppingBag` |
| Filtro | Funil | `Filter` |
| Discord | — | Ícone SVG custom (Discord não está no lucide) |
| Emulador | Servidor | `Server` |
| Plugin C++ | Código | `Code` |
| Visual Mod | Paleta | `Palette` |
| Script NPC | Scroll | `ScrollText` |
| IP/Servidor | Globe | `Globe` |
| Admin | Shield | `ShieldCheck` |
| Pedidos | Receipt | `Receipt` |
| Dashboard | BarChart | `BarChart3` |
| Copiar | Clipboard | `Copy` |
| Sucesso | Check | `CheckCircle` |
| Erro | X | `XCircle` |
| Pendente | Clock | `Clock` |
| Busca | Lupa | `Search` |
| Menu mobile | Hambúrguer | `Menu` |

---

## 4. Padrões de Interação

### 4.1. Hover States
- **Cards de produto:** borda muda de `border` para `primary` + `shadow-glow` (glow ciano sutil)
- **Botões primary:** background escurece 10% + cursor pointer
- **Links:** underline + cor `accent`

### 4.2. Focus States
- **Inputs:** ring ciano (`ring`) de 2px com offset
- **Botões:** ring ciano de 2px
- **Tab navigation:** outline visível em todos os interativos (acessibilidade)

### 4.3. Loading States
- **Cards:** `Skeleton` com shimmer (bg `muted` animando)
- **Botões:** spinner inline + texto "Processando..." + disabled
- **Página:** skeleton do layout completo (não spinner central)

### 4.4. Feedback (sonner toasts)
- **Sucesso:** ícone `CheckCircle` verde + mensagem
- **Erro:** ícone `XCircle` vermelho + mensagem
- **Info:** ícone `Info` ciano + mensagem
- Posição: top-right em desktop, top-center em mobile

### 4.5. Responsividade (breakpoints Tailwind)

| Breakpoint | Largura | Layout |
|------------|---------|--------|
| Default (mobile) | < 640px | 1 coluna, stack vertical, CTAs full-width |
| `sm` | >= 640px | 2 colunas de cards |
| `md` | >= 768px | Sidebar de filtros aparece |
| `lg` | >= 1024px | 3 colunas de cards, PDP 2 colunas |
| `xl` | >= 1280px | Container max-width, mais espaçamento |

---

## 5. Regras de Design

1. **Mobile-first sempre** — estilizar pro mobile, expandir com `sm:`, `md:`, `lg:`
2. **Touch targets 44px** — botões e links nunca menores que 44px em mobile
3. **Thumb zone** — CTAs principais (Comprar, Download) ficam na parte inferior em mobile
4. **Sem cores arbitrárias** — tudo vem dos tokens
5. **Espaçamento na escala** — só múltiplos de 4px
6. **Contraste mínimo 4.5:1** — texto sobre fundo (WCAG AA)
7. **Glow com moderação** — `shadow-glow` só em hover de cards, nunca em tudo
8. **Imagens 16:9** — thumbnails de produto padronizados
9. **Máximo 2 fontes** — Inter (UI) + JetBrains Mono (código/license)
10. **Sem light mode no MVP** — apenas dark mode

---

*Design System gerado pelo Design & UI em 16/02/2026.*
