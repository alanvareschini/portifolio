# Portifolio

Base frontend moderna pensada para:

- seguranca por padrao
- performance desde o inicio
- organizacao para evolucao

## Stack escolhida

- Next.js 15
- React 19
- TypeScript estrito
- React Query
- Zod
- Vitest + Testing Library
- ESLint + Prettier

## Estrutura

```text
app/           App Router do Next.js
src/
  app/         providers e bootstrap compartilhado
  routes/      composicao visual das paginas
  shared/      estilos, libs e UI reaproveitavel
  test/        setup de testes
```

## Decisoes de base

- `TypeScript` estrito para reduzir bugs cedo
- `Next.js` para estrutura robusta, App Router e otimizacoes nativas
- `React Query` para cache e controle de requisicoes
- `Zod` para validar ambiente e dados externos
- `dompurify` para renderizacoes HTML controladas
- `metadata` e headers preparados para endurecimento gradual
- `CI` simples para evitar regressao em push e PR

## Primeiros passos

```bash
npm install
npm run dev
```

O desenvolvimento local costuma abrir em `http://localhost:3000`.

## Comandos uteis

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Proximos passos recomendados

1. Definir identidade visual do portifolio.
2. Criar secoes reais como hero, projetos, sobre e contato.
3. Conectar uma API ou CMS se voce quiser conteudo editavel.
4. Adicionar `middleware.ts` e headers de seguranca quando entrar em producao.
