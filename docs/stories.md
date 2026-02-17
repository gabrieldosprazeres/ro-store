# User Stories — RO Store
**Baseado no:** PRD v2.0
**Priorização:** MoSCoW (Must/Should/Could)

---

## [Épico 1] Autenticação e Perfil

### US-001: Login com Discord
**Como** comprador
**Quero** fazer login com minha conta do Discord
**Para** acessar a loja de forma rápida usando a conta que já tenho

**Critérios de Aceite:**
- [ ] Botão "Entrar com Discord" na página de login (único método de autenticação)
- [ ] Após autenticação, redireciona para a vitrine
- [ ] Perfil é criado automaticamente na tabela `profiles` com email e discord_username
- [ ] Se o usuário já existe, faz login normalmente
- [ ] Botão de logout funcional

**Prioridade:** Alta (Must)
**Estimativa:** P

---

### US-003: Completar Perfil com CPF
**Como** comprador
**Quero** informar meu CPF no perfil ou no checkout
**Para** poder gerar cobranças Pix na plataforma

**Critérios de Aceite:**
- [ ] Campo de CPF com máscara (XXX.XXX.XXX-XX)
- [ ] Validação de CPF (dígitos verificadores)
- [ ] CPF armazenado de forma segura (criptografado)
- [ ] Se CPF não preenchido, solicitar no checkout antes de gerar Pix

**Prioridade:** Alta (Must)
**Estimativa:** P

---

## [Épico 2] Catálogo e Vitrine

### US-004: Listar Produtos na Vitrine
**Como** comprador
**Quero** ver todos os produtos disponíveis na página inicial
**Para** encontrar o mod que preciso

**Critérios de Aceite:**
- [ ] Grid de produtos com imagem, título, preço e categoria
- [ ] Produtos inativos não aparecem
- [ ] Ordenação padrão: mais recentes primeiro
- [ ] Layout responsivo (mobile-first)

**Prioridade:** Alta (Must)
**Estimativa:** M

---

### US-005: Filtrar Produtos por Emulador e Tipo
**Como** comprador
**Quero** filtrar produtos por emulador (rAthena/Hercules) e tipo (Script NPC/Plugin/Visual)
**Para** ver apenas mods compatíveis com meu servidor

**Critérios de Aceite:**
- [ ] Filtro por emulador: rAthena, Hercules, Ambos
- [ ] Filtro por tipo: Script NPC, Plugin C++, Visual Mod
- [ ] Filtros aplicados via query params (URL compartilhável)
- [ ] Contador de resultados atualizado ao filtrar

**Prioridade:** Alta (Must)
**Estimativa:** P

---

### US-006: Visualizar Página do Produto (PDP)
**Como** comprador
**Quero** ver todos os detalhes de um produto antes de comprar
**Para** ter certeza de que é compatível com meu servidor

**Critérios de Aceite:**
- [ ] Galeria de imagens com carrossel
- [ ] Embed de vídeo YouTube (se cadastrado)
- [ ] Tabela de compatibilidade: emulador, tipo de instalação, hexed date, requisitos
- [ ] Descrição completa e instruções de instalação
- [ ] Preço e botão "Comprar" destacados
- [ ] Meta tags para SEO (título, descrição, Open Graph)

**Prioridade:** Alta (Must)
**Estimativa:** G

---

## [Épico 3] Checkout e Pagamento

### US-007: Realizar Checkout com Pix
**Como** comprador
**Quero** pagar um produto via Pix
**Para** receber o download imediatamente

**Critérios de Aceite:**
- [ ] Página de checkout limpa (sem header/footer da loja)
- [ ] Resumo do pedido (produto, preço)
- [ ] Campo de CPF (se não preenchido no perfil)
- [ ] Checkbox obrigatório de aceite dos termos de produto digital
- [ ] Ao confirmar, gerar cobrança Pix via API Asaas
- [ ] Exibir QR Code + código copia-e-cola
- [ ] Timer de expiração do Pix visível
- [ ] Registro do aceite de termos com IP e timestamp no audit_logs

**Prioridade:** Alta (Must)
**Estimativa:** G

---

### US-008: Confirmar Pagamento via Webhook
**Como** sistema
**Quero** receber a confirmação de pagamento do Asaas via webhook
**Para** liberar o download automaticamente

**Critérios de Aceite:**
- [ ] Endpoint de webhook recebe POST do Asaas
- [ ] Validar autenticidade do webhook (token/assinatura)
- [ ] Atualizar status do pedido para "paid"
- [ ] Gerar license key automaticamente
- [ ] Registrar evento no audit_logs
- [ ] Confirmação refletida na UI em menos de 1 minuto (polling ou realtime)

**Prioridade:** Alta (Must)
**Estimativa:** G

---

## [Épico 4] Entrega Digital e Licenciamento

### US-009: Fazer Download do Produto Comprado
**Como** comprador
**Quero** baixar o arquivo do produto após o pagamento
**Para** instalar no meu servidor

**Critérios de Aceite:**
- [ ] Botão "Download" disponível na área "Meus Downloads"
- [ ] Download via Signed URL (Supabase Storage, validade 10 min)
- [ ] Limite de 5 downloads por compra
- [ ] Contador de downloads restantes visível
- [ ] Cada download registrado na tabela `downloads` (IP, user_agent, timestamp)
- [ ] Após 5 downloads, exibir mensagem para contatar suporte

**Prioridade:** Alta (Must)
**Estimativa:** M

---

### US-010: Visualizar License Key
**Como** comprador
**Quero** ver a chave de licença do produto que comprei
**Para** ativar o mod no meu servidor

**Critérios de Aceite:**
- [ ] License key exibida na área "Meus Downloads" e no email de confirmação
- [ ] Botão para copiar a license key (clipboard)
- [ ] License key gerada como UUID v4 ou hash SHA-256

**Prioridade:** Alta (Must)
**Estimativa:** P

---

### US-011: Vincular IP do Servidor à Licença
**Como** comprador
**Quero** informar o IP do meu servidor para vincular à licença
**Para** ativar o mod corretamente

**Critérios de Aceite:**
- [ ] Campo de IP na área "Meus Downloads" ao lado da licença
- [ ] Validação de formato de IP (IPv4)
- [ ] Salvar IP na tabela `licenses.bound_ip`
- [ ] Permitir alteração do IP 1x a cada 30 dias (self-service)
- [ ] Exibir data da próxima alteração permitida
- [ ] Registro de alteração no audit_logs

**Prioridade:** Alta (Must)
**Estimativa:** M

---

## [Épico 5] Área do Cliente

### US-012: Visualizar Meus Pedidos
**Como** comprador
**Quero** ver a lista dos meus pedidos e seus status
**Para** acompanhar minhas compras

**Critérios de Aceite:**
- [ ] Lista de pedidos com: produto, data, valor, status (pendente/pago/cancelado)
- [ ] Link para a página do produto
- [ ] Pedidos ordenados do mais recente ao mais antigo

**Prioridade:** Alta (Must)
**Estimativa:** P

---

### US-013: Visualizar Meus Downloads
**Como** comprador
**Quero** acessar todos os produtos que comprei em um só lugar
**Para** baixar novamente ou ver minhas licenças

**Critérios de Aceite:**
- [ ] Lista de produtos comprados com: nome, license key, IP vinculado, downloads restantes
- [ ] Botão de download funcional
- [ ] Botão de copiar license key
- [ ] Campo de IP binding com status (vinculado/pendente/bloqueado para alteração)

**Prioridade:** Alta (Must)
**Estimativa:** M

---

## [Épico 6] Painel Admin

### US-014: Dashboard de Vendas
**Como** admin
**Quero** ver um resumo das vendas
**Para** acompanhar o desempenho da loja

**Critérios de Aceite:**
- [ ] Total de vendas (valor e quantidade)
- [ ] Vendas por período (últimos 7, 30, 90 dias)
- [ ] Produto mais vendido
- [ ] Gráfico de vendas ao longo do tempo (recharts)
- [ ] Acesso restrito a usuários com role "admin"

**Prioridade:** Alta (Must)
**Estimativa:** M

---

### US-015: CRUD de Produtos
**Como** admin
**Quero** cadastrar, editar e remover produtos
**Para** gerenciar o catálogo da loja

**Critérios de Aceite:**
- [ ] Formulário com: título, slug (auto-gerado), descrição, preço, categoria, emulador
- [ ] Upload de imagens (Supabase Storage, bucket público)
- [ ] Upload de arquivo do produto (Supabase Storage, bucket privado)
- [ ] Campo de vídeo YouTube (URL)
- [ ] Campos de compatibilidade: emulador, tipo de instalação, hexed date, requisitos
- [ ] Toggle ativo/inativo
- [ ] Validação com zod
- [ ] Edição e exclusão com confirmação

**Prioridade:** Alta (Must)
**Estimativa:** G

---

### US-016: Gestão de Pedidos
**Como** admin
**Quero** ver todos os pedidos e seus detalhes
**Para** acompanhar vendas e resolver problemas

**Critérios de Aceite:**
- [ ] Lista de pedidos com filtro por status
- [ ] Detalhes do pedido: comprador, produto, valor, método, data, status
- [ ] Dados do comprador: email, CPF, Discord
- [ ] Link para os logs de auditoria do pedido

**Prioridade:** Alta (Must)
**Estimativa:** M

---

### US-017: Logs de Auditoria
**Como** admin
**Quero** ver logs detalhados de ações dos usuários
**Para** ter provas em caso de disputa de chargeback

**Critérios de Aceite:**
- [ ] Lista de logs com: usuário, ação, IP, data/hora, detalhes
- [ ] Filtro por usuário e por tipo de ação
- [ ] Ações logadas: download de arquivo, aceite de termos, alteração de IP, login
- [ ] Logs não podem ser editados ou deletados (append-only)

**Prioridade:** Alta (Must)
**Estimativa:** M

---

## [Épico 7] SEO e Emails

### US-018: SEO Básico nas Páginas de Produto
**Como** admin
**Quero** que as páginas de produto sejam indexadas pelo Google
**Para** atrair compradores via busca orgânica

**Critérios de Aceite:**
- [ ] SSR nas páginas de produto (Server Components)
- [ ] Meta tags dinâmicas: title, description, og:title, og:description, og:image
- [ ] Sitemap.xml gerado automaticamente
- [ ] URLs amigáveis: `/products/[slug]`

**Prioridade:** Média (Should)
**Estimativa:** M

---

### US-019: Emails Transacionais
**Como** comprador
**Quero** receber email de confirmação de compra
**Para** ter registro da transação e da license key

**Critérios de Aceite:**
- [ ] Email enviado após pagamento confirmado
- [ ] Conteúdo: nome do produto, license key, link para área de downloads
- [ ] Email de lembrete se Pix não pago após 15 minutos
- [ ] Remetente configurado (ex: noreply@rostore.com.br)

**Prioridade:** Média (Should)
**Estimativa:** M

---

## Resumo de Priorização

| Prioridade | Stories | IDs |
|------------|---------|-----|
| **Must** (MVP) | 16 | US-001, US-003 a US-017 |
| **Should** (MVP+) | 2 | US-018, US-019 |

## Estimativa de Esforço

| Tamanho | Quantidade | Stories |
|---------|-----------|---------|
| **P** (pequeno) | 5 | US-001, US-003, US-005, US-010, US-012 |
| **M** (médio) | 8 | US-004, US-009, US-011, US-013, US-014, US-016, US-017, US-018, US-019 |
| **G** (grande) | 5 | US-006, US-007, US-008, US-015 |

---

*Stories geradas pelo PO em 16/02/2026, baseadas no PRD v2.0.*
