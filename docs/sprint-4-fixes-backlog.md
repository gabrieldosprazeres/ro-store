# Backlog de Correções — Sprint 4

Baseado no Code Review Sprint 4 (`docs/review-sprint-4.md`).

## Contexto

O Code Review Sprint 4 foi aprovado com ressalvas. 2 blockers foram corrigidos durante o review (processo incorreto — deveria ter passado pelo Backlog primeiro). 1 warning pendente precisa ser resolvido antes do QA.

## Task 4-fix.1: Extrair Discord link para constante de configuração

**Tipo:** fix
**Estimativa:** P
**Origem:** Code Review Sprint 4 — 🟡 Warning #1

**Arquivo envolvido:**
- Criar: `src/lib/constants.ts`
- Modificar: `src/components/account/download-button.tsx`

**O que fazer:**
1. Criar `src/lib/constants.ts` com constantes da aplicação:
   - `DISCORD_INVITE_URL` — URL do Discord para suporte
   - `MAX_DOWNLOADS` — limite de downloads por pedido (5)
   - `COOLDOWN_DAYS` — cooldown de alteração de IP em dias (30)
2. Em `download-button.tsx:54`: substituir `https://discord.gg/ro-store` pela constante `DISCORD_INVITE_URL`
3. Em `download.ts`: substituir `MAX_DOWNLOADS` local pela importação de `constants.ts`
4. Em `license.ts` e `ip-binding-form.tsx`: substituir `COOLDOWN_DAYS` local pela importação de `constants.ts`

**Resultado esperado:** Nenhum valor "mágico" hardcoded nos componentes. Constantes centralizadas em um único arquivo, fáceis de manter.

**Critério de saída:**
- [ ] Discord URL vem de `constants.ts`
- [ ] `MAX_DOWNLOADS` centralizado (usado em `download.ts` e `download-button.tsx`)
- [ ] `COOLDOWN_DAYS` centralizado (usado em `license.ts` e `ip-binding-form.tsx`)
- [ ] Build passa sem erros
- [ ] 153 testes existentes continuam passando
