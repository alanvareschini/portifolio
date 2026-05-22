---
name: docker-deploy
description: Use for deployment and environment tasks for this Next.js portfolio, including Docker, docker-compose, Vercel, Railway, environment variables, release checks, and deployment documentation.
---

# Docker Deploy

## Quando usar

Use para Docker, compose, Vercel, Railway, build de produção, variáveis de ambiente e preparação
de deploy.

## Passos

1. Leia `docs/deploy.md` e localize arquivos reais de deploy antes de propor comandos.
2. Confirme versão de Node, gerenciador de pacotes, lockfile usado e scripts do `package.json`.
3. No estado atual, trate Vercel como sugestão inicial e Docker/Railway como não configurados até
   que existam arquivos no repositório.
4. Separe variáveis públicas de segredos e documente apenas nomes e finalidade.
5. Se adicionar Docker, crie build reprodutível, usuário/porta adequados e ignore artefatos
   desnecessários.
6. Antes de publicar, rode qualidade, build e checagem visual do fluxo crítico.

## Checklist final

- [ ] Comandos descritos existem ou estão claramente marcados como sugestão.
- [ ] Variáveis de ambiente necessárias foram mapeadas sem valores secretos.
- [ ] Build de produção e assets públicos foram verificados.
- [ ] Estratégia de rollback ou risco de release foi citado quando relevante.

## Erros comuns

- Inventar `docker compose` em projeto sem compose.
- Publicar variável secreta com prefixo `NEXT_PUBLIC_`.
- Ignorar divergência entre `package-lock.json` e `pnpm-lock.yaml`.
- Validar só `dev` e não `build`.

## Entrega esperada

Forneça configuração/arquivos afetados, provedor alvo, comandos reais, variáveis necessárias,
validações e lacunas pendentes do deploy.
