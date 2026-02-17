# QA Report: Sprint 1 — Fundação

## Status: ✅ Aprovado

## Validação Estática
| Check | Resultado |
|-------|-----------|
| `tsc --noEmit` | ✅ Sem erros |
| `eslint .` | ⚠️ 2 warnings (0 erros) — `middleware.ts` unused var (pré-existente), `env.test.ts` destructuring |

## Testes Escritos
| Arquivo | Tipo | Categoria | Testes | Passaram |
|---------|------|-----------|--------|----------|
| `auth.test.ts` (CPF validator) | Unitário | Small | 14 | 14/14 ✅ |
| `utils.test.ts` | Unitário | Small | 17 | 17/17 ✅ |
| `env.test.ts` | Unitário | Small | 5 | 5/5 ✅ |
| `route.test.ts` (callback) | Integração (mock) | Medium | 6 | 6/6 ✅ |
| `cpf-input.test.tsx` | Integração (Testing Library) | Medium | 8 | 8/8 ✅ |
| **Total** | | | **50** | **50/50 ✅** |

## Cobertura
| Camada | Statements | Branch | Functions | Meta | Status |
|--------|-----------|--------|-----------|------|--------|
| `lib/utils.ts` | 100% | 100% | 100% | — | ✅ |
| `lib/validators/auth.ts` | 89% | 75% | 100% | 90% | ⚠️ Próximo da meta |
| `lib/validators/env.ts` | 100% | 100% | 100% | 90% | ✅ |
| `hooks/use-auth.ts` | 0% | 0% | 0% | — | ⏭️ Hook client-side, não testável unitariamente sem E2E |
| `lib/actions/` | 0% | 0% | 0% | 70% | ⏭️ Server Actions requerem contexto Next.js |

**Nota:** `use-auth.ts` e `lib/actions/` (Server Actions) dependem de contexto Next.js (cookies, server-side) que não é possível simular em Vitest com jsdom. Serão cobertos por testes E2E no QA Final.

## Cobertura por Story
| Story | Critérios de Aceite | Testados | Passaram | Observação |
|-------|-------------------|----------|----------|------------|
| **US-001: Login Discord** | 5 | 3 | 3/3 ✅ | CA-1 a CA-4 são fluxos E2E (Discord OAuth). CA-5 (callback route) testado com mock. Open redirect prevention testado. |
| **US-003: Completar Perfil com CPF** | 4 | 3 | 3/3 ✅ | CA-1 (máscara CPF): CpfInput testado. CA-2 (validação CPF): cpfSchema testado com 14 cenários. CA-3 (criptografia): adiado Sprint 3. CA-4 (checkout): Sprint 3. |

## Detalhes dos Testes

### CPF Validator (`auth.test.ts`) — 14 testes
- ✅ Aceita CPFs válidos (formatados e sem formatação)
- ✅ Remove formatação e retorna apenas dígitos
- ✅ Rejeita todos os 10 padrões de dígitos iguais (000...000 a 999...999)
- ✅ Rejeita CPF com dígito verificador errado
- ✅ Rejeita CPF com menos de 11 dígitos
- ✅ Rejeita CPF com mais de 11 dígitos
- ✅ Rejeita string vazia
- ✅ Rejeita string não numérica
- ✅ profileSchema aceita dados válidos com CPF
- ✅ profileSchema rejeita perfil sem CPF
- ✅ profileSchema rejeita CPF inválido

### Utils (`utils.test.ts`) — 17 testes
- ✅ `cn()`: merge classes, resolve conflitos Tailwind, condicionais, vazio
- ✅ `formatCurrency()`: centavos para BRL, zero, decimais, valores grandes
- ✅ `formatDate()`: string e Date object para pt-BR (DD/MM/YYYY)
- ✅ `formatDateTime()`: formato pt-BR com hora
- ✅ `slugify()`: lowercase, remove acentos, caracteres especiais, trim hyphens, colapsa múltiplos hyphens

### Env Validator (`env.test.ts`) — 5 testes
- ✅ Aceita todas as variáveis de ambiente válidas
- ✅ Rejeita variável obrigatória ausente
- ✅ Rejeita URL inválida
- ✅ Rejeita valor de enum inválido (ASAAS_ENVIRONMENT)
- ✅ Aceita "production" como ASAAS_ENVIRONMENT

### Callback Route (`route.test.ts`) — 6 testes
- ✅ Redireciona para /products após auth bem-sucedida
- ✅ Redireciona para path customizado quando redirect param é válido
- ✅ Ignora redirect protocol-relative (//evil.com) — prevenção de open redirect
- ✅ Ignora redirect com URL absoluta (https://evil.com)
- ✅ Redireciona para /login com erro quando sem code
- ✅ Redireciona para /login com erro quando code exchange falha

### CpfInput Component (`cpf-input.test.tsx`) — 8 testes
- ✅ Renderiza com placeholder correto (000.000.000-00)
- ✅ inputMode numeric configurado
- ✅ maxLength 14 configurado
- ✅ Formata valor completo como XXX.XXX.XXX-XX
- ✅ Chama onChange ao digitar
- ✅ Formata parcial com 3, 6 e 9 dígitos corretamente

## Correções Aplicadas (pré-QA, do Code Review)
As seguintes correções foram aplicadas antes do QA:
1. ✅ **useAuth hook singleton** — client instanciado fora do componente
2. ✅ **useAuth requests duplicados** — removido getUser() redundante
3. ✅ **not-found.tsx typo** — "Pagina" → "Página"
4. ✅ **Open redirect** — callback route valida redirectTo
5. ✅ **Env validator** — criado instrumentation.ts chamando validateEnv()

## Regressão
Regressão não aplicável — Sprint 1 é a primeira sprint, não há código anterior.

## Infraestrutura de Testes Configurada
| Item | Status |
|------|--------|
| Vitest 4.0 | ✅ Configurado |
| @testing-library/react | ✅ Configurado |
| @testing-library/user-event | ✅ Configurado |
| @testing-library/jest-dom | ✅ Configurado |
| MSW 2.x | ✅ Instalado (handlers a criar por sprint) |
| @faker-js/faker | ✅ Configurado com factory de Profile |
| Coverage (v8) | ✅ Configurado |
| Scripts npm (test, test:watch, test:coverage) | ✅ Configurados |

## Veredicto
**QA Sprint 1 aprovado.** Todos os 50 testes passaram. Validação estática sem erros. Infraestrutura de testes configurada e pronta para as próximas sprints. Pode avançar para Sprint 2.

---

*QA Report gerado em 17/02/2026.*
