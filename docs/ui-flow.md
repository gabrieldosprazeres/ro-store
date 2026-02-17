# UI Flow — RO Store
**Baseado no:** PRD v2.0 + Design System v1.0
**Abordagem:** Mobile-first
**Versão:** 1.0

---

## 1. Mapa de Navegação

```
/ (Home — redireciona para /products)
│
├── /products                          ← Vitrine (catálogo)
│   └── /products/[slug]              ← Página do produto (PDP)
│       └── /checkout/[slug]          ← Checkout (Pix)
│           └── /checkout/success     ← Confirmação de pagamento
│
├── /login                             ← Login via Discord
│
├── /account                           ← Área do cliente
│   ├── /account/orders               ← Meus pedidos
│   └── /account/downloads            ← Meus downloads + licenças
│
└── /admin                             ← Painel admin (protegido por role)
    ├── /admin/dashboard              ← Dashboard de vendas
    ├── /admin/products               ← Lista de produtos
    │   ├── /admin/products/new       ← Criar produto
    │   └── /admin/products/[id]/edit ← Editar produto
    ├── /admin/orders                 ← Lista de pedidos
    │   └── /admin/orders/[id]        ← Detalhe do pedido
    └── /admin/logs                   ← Logs de auditoria
```

### Layouts por rota

| Rota | Layout | Auth |
|------|--------|------|
| `/products`, `/products/[slug]` | StoreLayout | Pública |
| `/login` | AuthLayout | Pública |
| `/checkout/*` | CheckoutLayout | Protegida |
| `/account/*` | StoreLayout | Protegida |
| `/admin/*` | DashboardLayout | Protegida (role: admin) |

---

## 2. Fluxo de Telas (Mobile-First)

### 2.1. Login (`/login`)

**Layout:** AuthLayout (card centralizado, fundo `background`)

#### Mobile (< 640px)
```
┌─────────────────────────┐
│                         │
│        [Logo RO Store]  │
│                         │
│   ┌───────────────────┐ │
│   │                   │ │
│   │  Bem-vindo à      │ │
│   │  RO Store         │ │
│   │                   │ │
│   │  A loja de mods   │ │
│   │  para seu servidor│ │
│   │                   │ │
│   │ [🎮 Entrar com    │ │
│   │     Discord    ]  │ │
│   │                   │ │
│   │  Ao entrar, você  │ │
│   │  concorda com os  │ │
│   │  Termos de Uso    │ │
│   │                   │ │
│   └───────────────────┘ │
│                         │
└─────────────────────────┘
```

#### Desktop (> 1024px)
- Mesmo card, centralizado com max-width 400px
- Background pode ter um padrão sutil (grid dots ou gradiente)

---

### 2.2. Vitrine / Catálogo (`/products`)

**Layout:** StoreLayout

#### Mobile (< 640px)
```
┌─────────────────────────┐
│ [Logo]    [🔍] [Avatar] │ ← Header sticky
├─────────────────────────┤
│                         │
│ [🔍 Buscar mods...]     │ ← Search bar
│                         │
│ [rAthena] [Hercules]    │ ← FilterChips (scroll horizontal)
│ [Script] [Plugin] [Vis] │
│                         │
│ 12 produtos encontrados │
│                         │
│ ┌─────────────────────┐ │
│ │ [  Imagem 16:9    ] │ │ ← ProductCard
│ │ Título do Mod       │ │
│ │ [rAthena] [Plugin]  │ │    CompatibilityBadges
│ │ R$ 49,90            │ │    PriceTag
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ [  Imagem 16:9    ] │ │ ← ProductCard
│ │ Título do Mod       │ │
│ │ [Hercules] [Script] │ │
│ │ R$ 29,90            │ │
│ └─────────────────────┘ │
│                         │
│ ... mais cards ...      │
│                         │
├─────────────────────────┤
│ [Footer]                │
└─────────────────────────┘
```

#### Tablet (>= 768px)
- Grid 2 colunas de cards
- Filtros em sidebar à esquerda (colapsável)

#### Desktop (>= 1024px)
- Grid 3 colunas de cards
- Sidebar de filtros fixa à esquerda (240px)
- Search bar no header

---

### 2.3. Página do Produto — PDP (`/products/[slug]`)

**Layout:** StoreLayout

#### Mobile (< 640px)
```
┌─────────────────────────┐
│ [←] Voltar    [Avatar]  │ ← Header com back
├─────────────────────────┤
│                         │
│ ┌─────────────────────┐ │
│ │                     │ │
│ │   [Imagem/Vídeo]    │ │ ← Galeria (swipe horizontal)
│ │    full width       │ │
│ │                     │ │
│ └─────────────────────┘ │
│ [ ● ○ ○ ○ ]            │ ← Indicadores do carrossel
│                         │
│ Título do Mod           │ ← h1, bold
│ R$ 49,90                │ ← PriceTag grande
│                         │
│ [rAthena] [Plugin C++]  │ ← CompatibilityBadges
│                         │
│ ┌─────────────────────┐ │
│ │ Compatibilidade     │ │ ← CompatibilityTable
│ │───────────────────  │ │
│ │ Emulador: rAthena   │ │
│ │ Tipo: Plugin C++    │ │
│ │ Hexed: 2021-11-03   │ │
│ │ Requisitos: GCC 9+  │ │
│ └─────────────────────┘ │
│                         │
│ Descrição               │ ← h2
│ Lorem ipsum dolor sit   │
│ amet, consectetur...    │
│                         │
│ Instalação              │ ← h2
│ 1. Extraia o arquivo    │
│ 2. Copie para src/      │
│ 3. Recompile o server   │
│                         │
│                         │
│ ┌─────────────────────┐ │
│ │  [🛒 Comprar]       │ │ ← CTA fixo no bottom (thumb zone)
│ │   R$ 49,90          │ │    44px min height
│ └─────────────────────┘ │
└─────────────────────────┘
```

#### Desktop (>= 1024px)
```
┌──────────────────────────────────────────────┐
│ [Header com nav completa]                     │
├──────────────────────────────────────────────┤
│                                              │
│  ┌──────────────────┐  ┌──────────────────┐  │
│  │                  │  │ Título do Mod    │  │
│  │  [Galeria de     │  │ R$ 49,90         │  │
│  │   Imagens com    │  │                  │  │
│  │   thumbnails     │  │ [rAthena][C++]   │  │
│  │   laterais]      │  │                  │  │
│  │                  │  │ ┌──────────────┐ │  │
│  │                  │  │ │Compatibilid. │ │  │
│  │                  │  │ │Emulador: ... │ │  │
│  │                  │  │ │Tipo: ...     │ │  │
│  │                  │  │ └──────────────┘ │  │
│  │                  │  │                  │  │
│  │                  │  │ [🛒 Comprar]     │  │
│  └──────────────────┘  └──────────────────┘  │
│          60%                   40%            │
│                                              │
│  Descrição                                   │
│  ─────────                                   │
│  Lorem ipsum dolor sit amet...               │
│                                              │
│  Instalação                                  │
│  ──────────                                  │
│  1. Extraia o arquivo...                     │
│                                              │
├──────────────────────────────────────────────┤
│ [Footer]                                     │
└──────────────────────────────────────────────┘
```

---

### 2.4. Checkout (`/checkout/[slug]`)

**Layout:** CheckoutLayout (sem header/footer — foco na conversão)

#### Mobile (< 640px)
```
┌─────────────────────────┐
│     [Logo RO Store]     │ ← Logo centralizado, pequeno
├─────────────────────────┤
│                         │
│ Resumo do Pedido        │ ← h2
│ ┌─────────────────────┐ │
│ │ [img] Título Mod    │ │
│ │       R$ 49,90      │ │
│ └─────────────────────┘ │
│                         │
│ CPF *                   │ ← Input com máscara
│ [___.___.___-__]        │    (pré-preenchido se já tem)
│                         │
│ ☑ Declaro que este é um │ ← Checkbox obrigatório
│   produto digital de    │
│   consumo imediato...   │
│   [Ler termos completos]│
│                         │
│ ┌─────────────────────┐ │
│ │ [Pagar com Pix]     │ │ ← CTA primary, full-width
│ │  R$ 49,90           │ │
│ └─────────────────────┘ │
│                         │
│ 🔒 Pagamento seguro     │ ← Trust signal
│                         │
└─────────────────────────┘
```

#### Após gerar Pix:
```
┌─────────────────────────┐
│     [Logo RO Store]     │
├─────────────────────────┤
│                         │
│ Escaneie o QR Code      │ ← h2
│ ou copie o código       │
│                         │
│ ┌─────────────────────┐ │
│ │                     │ │
│ │   [QR Code Pix]     │ │ ← QR Code grande (240x240)
│ │                     │ │
│ └─────────────────────┘ │
│                         │
│ ⏱ Expira em 14:32       │ ← Timer countdown
│                         │
│ Pix Copia e Cola:       │
│ ┌─────────────────────┐ │
│ │ 00020126...  [📋]   │ │ ← Código + CopyButton
│ └─────────────────────┘ │
│                         │
│ R$ 49,90                │ ← Valor em destaque
│                         │
│ ⏳ Aguardando            │ ← Status com animação pulse
│    pagamento...         │
│                         │
└─────────────────────────┘
```

#### Desktop (>= 1024px)
- Layout 2 colunas: resumo à esquerda, pagamento à direita
- Max-width 800px, centralizado

---

### 2.5. Confirmação de Pagamento (`/checkout/success`)

**Layout:** CheckoutLayout

#### Mobile (< 640px)
```
┌─────────────────────────┐
│     [Logo RO Store]     │
├─────────────────────────┤
│                         │
│     ✅                   │ ← Ícone grande, cor success
│                         │
│ Pagamento Confirmado!   │ ← h1
│                         │
│ Título do Mod           │
│ R$ 49,90                │
│                         │
│ Sua chave de licença:   │
│ ┌─────────────────────┐ │
│ │ a1b2c3-d4e5-f6g7    │ │ ← Mono font + CopyButton
│ │                [📋] │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ [⬇ Fazer Download]  │ │ ← CTA primary
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ [Ir para Meus       │ │ ← CTA secondary
│ │  Downloads]         │ │
│ └─────────────────────┘ │
│                         │
│ 📧 Enviamos os detalhes │
│    para seu email.      │
│                         │
└─────────────────────────┘
```

---

### 2.6. Área do Cliente — Meus Pedidos (`/account/orders`)

**Layout:** StoreLayout

#### Mobile (< 640px)
```
┌─────────────────────────┐
│ [Logo]    [🔍] [Avatar] │
├─────────────────────────┤
│                         │
│ [Pedidos] [Downloads]   │ ← Tabs de navegação
│ ─────────               │
│                         │
│ ┌─────────────────────┐ │
│ │ Título do Mod       │ │ ← OrderRow
│ │ 15/02/2026          │ │
│ │ R$ 49,90  [🟢 Pago] │ │    StatusBadge
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Outro Mod           │ │
│ │ 10/02/2026          │ │
│ │ R$ 29,90 [🟡Pend.]  │ │
│ └─────────────────────┘ │
│                         │
│ ... mais pedidos ...    │
│                         │
└─────────────────────────┘
```

---

### 2.7. Área do Cliente — Meus Downloads (`/account/downloads`)

**Layout:** StoreLayout

#### Mobile (< 640px)
```
┌─────────────────────────┐
│ [Logo]    [🔍] [Avatar] │
├─────────────────────────┤
│                         │
│ [Pedidos] [Downloads]   │
│            ─────────    │
│                         │
│ ┌─────────────────────┐ │
│ │ Título do Mod       │ │ ← LicenseCard
│ │                     │ │
│ │ Licença:            │ │
│ │ a1b2c3-d4e5  [📋]   │ │    Mono + CopyButton
│ │                     │ │
│ │ IP do Servidor:     │ │
│ │ [192.168.1.1  ] [💾]│ │    Input + Save
│ │ Próx. alteração:    │ │
│ │ 15/03/2026          │ │
│ │                     │ │
│ │ Downloads: 3/5      │ │    Contador
│ │ [⬇ Download]        │ │    CTA
│ └─────────────────────┘ │
│                         │
│ ... mais licenças ...   │
│                         │
└─────────────────────────┘
```

---

### 2.8. Admin — Dashboard (`/admin/dashboard`)

**Layout:** DashboardLayout (sidebar + main)

#### Mobile (< 768px)
- Sidebar vira hambúrguer menu (Sheet)
- Stats cards em stack vertical

```
┌─────────────────────────┐
│ [☰] Dashboard  [Avatar] │
├─────────────────────────┤
│                         │
│ ┌───────┐ ┌───────┐    │
│ │ R$    │ │       │    │ ← StatsCards (2 colunas)
│ │2.450  │ │ 47    │    │
│ │Vendas │ │Pedidos│    │
│ └───────┘ └───────┘    │
│ ┌───────┐ ┌───────┐    │
│ │ 12    │ │ R$52  │    │
│ │Clientes│ │Ticket │    │
│ └───────┘ └───────┘    │
│                         │
│ Vendas (últimos 30d)   │
│ ┌─────────────────────┐ │
│ │ [Gráfico de linha]  │ │ ← recharts AreaChart
│ │                     │ │
│ └─────────────────────┘ │
│                         │
│ Últimos pedidos         │
│ ┌─────────────────────┐ │
│ │ User1 - R$49 [Pago] │ │
│ │ User2 - R$29 [Pend] │ │
│ │ User3 - R$79 [Pago] │ │
│ └─────────────────────┘ │
│                         │
└─────────────────────────┘
```

#### Desktop (>= 1024px)
```
┌────────┬─────────────────────────────────────┐
│        │ Dashboard               [Avatar]    │
│ [Logo] ├─────────────────────────────────────┤
│        │                                     │
│ 📊 Dash│ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ 📦 Prod│ │Vend│ │Ped.│ │Cli.│ │Tick│       │ ← 4 StatsCards
│ 🧾 Ped.│ └────┘ └────┘ └────┘ └────┘       │
│ 📋 Logs│                                     │
│        │ ┌──────────────────────────────┐    │
│        │ │ [Gráfico de vendas]          │    │
│        │ │                              │    │
│        │ └──────────────────────────────┘    │
│        │                                     │
│        │ Últimos pedidos                     │
│        │ ┌──────────────────────────────┐    │
│        │ │ Tabela com colunas:          │    │
│        │ │ Cliente | Produto | Valor |  │    │
│        │ │ Status | Data                │    │
│        │ └──────────────────────────────┘    │
│        │                                     │
└────────┴─────────────────────────────────────┘
  240px              restante
```

---

### 2.9. Admin — Produtos (`/admin/products`)

**Layout:** DashboardLayout

#### Desktop
```
┌────────┬─────────────────────────────────────┐
│        │ Produtos          [+ Novo Produto]  │
│ Sidebar├─────────────────────────────────────┤
│        │                                     │
│        │ [🔍 Buscar...]                      │
│        │                                     │
│        │ ┌──────────────────────────────┐    │
│        │ │ Título | Preço | Cat. | Emu. │    │
│        │ │ Status | Ações               │    │
│        │ │───────────────────────────── │    │
│        │ │ Mod A  | R$49  | Plugin |    │    │
│        │ │ rAthena | ✅ | [✏️] [🗑️]    │    │
│        │ │                              │    │
│        │ │ Mod B  | R$29  | Script |    │    │
│        │ │ Hercules | ✅ | [✏️] [🗑️]   │    │
│        │ └──────────────────────────────┘    │
│        │                                     │
└────────┴─────────────────────────────────────┘
```

---

### 2.10. Admin — Logs (`/admin/logs`)

**Layout:** DashboardLayout

#### Desktop
```
┌────────┬─────────────────────────────────────┐
│        │ Logs de Auditoria                   │
│ Sidebar├─────────────────────────────────────┤
│        │                                     │
│        │ Filtros:                             │
│        │ [Usuário ▾] [Ação ▾] [Período ▾]   │
│        │                                     │
│        │ ┌──────────────────────────────┐    │
│        │ │ Data/Hora | Usuário | Ação | │    │
│        │ │ IP | Detalhes                │    │
│        │ │─────────────────────────────│    │
│        │ │ 16/02 14:32 | user@mail |   │    │
│        │ │ download | 189.x.x.x |     │    │
│        │ │ {order: "abc", file: "..."}  │    │
│        │ │                              │    │
│        │ │ 16/02 14:30 | user@mail |   │    │
│        │ │ terms_accepted | 189.x.x.x  │    │
│        │ └──────────────────────────────┘    │
│        │                                     │
│        │ [← Anterior] Pág 1 de 12 [Próx →]  │
│        │                                     │
└────────┴─────────────────────────────────────┘
```

---

## 3. Fluxo de Navegação Principal

```
                    ┌──────────┐
                    │  Discord │
                    │  / SEO   │
                    └────┬─────┘
                         │
                         ▼
                  ┌──────────────┐
                  │  /products   │ ← Vitrine (landing)
                  │  (catálogo)  │
                  └──────┬───────┘
                         │ clica num produto
                         ▼
                ┌────────────────┐
                │ /products/slug │ ← PDP
                │ (detalhe)      │
                └───────┬────────┘
                        │ "Comprar"
                        ▼
                  ┌─────────────┐     não logado
                  │  Logado?    │────────────────┐
                  └──────┬──────┘                │
                    sim  │                       ▼
                         │               ┌──────────┐
                         │               │  /login   │
                         │               │ (Discord) │
                         │               └─────┬─────┘
                         │                     │
                         ◄─────────────────────┘
                         │
                         ▼
               ┌──────────────────┐
               │ /checkout/slug   │ ← Checkout
               │ CPF + Termos     │
               │ Gerar Pix        │
               └────────┬─────────┘
                        │ pagou
                        ▼
              ┌───────────────────┐
              │ /checkout/success │ ← Confirmação
              │ License Key       │
              │ Download          │
              └────────┬──────────┘
                       │
              ┌────────┴──────────┐
              │                   │
              ▼                   ▼
   ┌──────────────────┐  ┌────────────────┐
   │/account/downloads│  │/account/orders │
   │ IP Binding       │  │ Histórico      │
   │ Re-download      │  │                │
   └──────────────────┘  └────────────────┘
```

---

## 4. Estados Especiais

### Vitrine vazia (sem produtos)
```
┌─────────────────────────┐
│                         │
│     [📦 ícone grande]   │
│                         │
│  Nenhum produto         │
│  encontrado             │
│                         │
│  Tente remover os       │
│  filtros aplicados.     │
│                         │
│  [Limpar filtros]       │
│                         │
└─────────────────────────┘
```

### Sem pedidos
```
Você ainda não fez nenhuma compra.
[Explorar produtos →]
```

### Pix expirado
```
⏱ Tempo esgotado

O código Pix expirou.
[Gerar novo Pix]
```

### Erro no pagamento
```
❌ Não foi possível processar

Tente novamente ou entre em contato
pelo Discord.
[Tentar novamente]
```

### Download esgotado (5/5)
```
Você atingiu o limite de downloads.
Entre em contato pelo Discord para
solicitar downloads adicionais.
[Abrir Discord]
```

---

*UI Flow gerado pelo Design & UI em 16/02/2026.*
