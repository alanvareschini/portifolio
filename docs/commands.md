# Commands

## Ambiente

- Node requerido em `package.json`: `>=22.0.0`.
- `.nvmrc` existe para apoiar a versão local de Node.
- O README e a CI usam `npm`.
- Há `package-lock.json`, `pnpm-lock.yaml` e `pnpm-workspace.yaml`; o gerenciador oficial ainda
  precisa ser confirmado antes de padronizar lockfiles.

## Comandos Reais Encontrados

| Tarefa                         | Comando                      |
| ------------------------------ | ---------------------------- |
| Instalar dependências          | `npm install`                |
| Rodar local                    | `npm run dev`                |
| Rodar local em porta explícita | `npm run dev -- --port 3000` |
| Build                          | `npm run build`              |
| Servir build                   | `npm run start`              |
| Lint                           | `npm run lint`               |
| Typecheck                      | `npm run typecheck`          |
| Testes unitários               | `npm run test`               |
| Testes em watch                | `npm run test:watch`         |
| Formatar                       | `npm run format`             |
| Verificar formatação           | `npm run format:check`       |

O endereço local documentado no README é `http://localhost:3000`.

## CI

`.github/workflows/ci.yml` roda, nesta ordem:

1. `npm install`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run test`
5. `npm run build`

## Docker

Não foram encontrados `Dockerfile`, `docker-compose.yml` ou scripts Docker. Se Docker for
necessário depois, documente os comandos reais junto da configuração adicionada.

## Banco De Dados

Não foi detectado banco de dados, migração ou script de seed nesta raiz.

## Sugestoes Ainda Nao Configuradas

- Padronizar um único gerenciador de pacotes e atualizar README/CI somente após decisão.
- Criar testes e2e apenas quando houver ferramenta e scripts definidos para isso.
