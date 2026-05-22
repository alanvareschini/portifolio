---
name: backend-api
description: Use for backend or API work connected to this portfolio, including endpoints, authentication, validation, database access, and frontend HTTP integration while first verifying whether a backend exists.
---

# Backend API

## Quando usar

Use para endpoints, autenticação, validação de payload, banco de dados, integrações HTTP, rotas
API do Next ou conexão com serviço externo.

## Passos

1. Leia `AGENTS.md`, `docs/architecture.md` e `docs/commands.md`.
2. Verifique a arquitetura real antes de codar; no estado documentado não há backend nem banco
   nesta raiz.
3. Se houver API externa, revise `src/shared/lib/http.ts`, `src/shared/lib/env.ts`, contrato de
   payload, erros e CORS.
4. Valide entrada e saída na fronteira, autentique antes de autorizar e mantenha segredos fora do
   cliente.
5. Se criar backend ou rota API, documente comandos, variáveis de ambiente, testes e fluxo de
   deploy.
6. Adicione teste para validações e casos de erro quando a base permitir.

## Checklist final

- [ ] Backend real e camada de dados foram identificados.
- [ ] Validação, autenticação, autorização e erros foram considerados.
- [ ] Nenhum segredo entrou em `NEXT_PUBLIC_*`, código ou docs.
- [ ] Contrato consumido pelo frontend foi documentado.

## Erros comuns

- Supor banco ou framework backend sem localizar configs reais.
- Confiar somente em validação do cliente.
- Retornar HTML ou erro genérico onde o cliente espera JSON.
- Resolver CORS afrouxando origens sem entender credenciais e ambiente.

## Entrega esperada

Explique endpoints ou integrações afetadas, arquivos alterados, migrações/configs se existirem,
testes rodados e riscos de segurança ou dados pendentes.
