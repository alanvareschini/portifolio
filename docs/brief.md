# Brief

## O Que E

`Portifolio` é uma base frontend para apresentar trabalho e identidade profissional em uma
experiência visual moderna. O estado atual tem uma home com hero dividida entre perfis
`designer` e `<coder>`, navegação, assets de retrato, uma linha WebGL ligada ao scroll e uma
seção inicial de trabalhos.

## Para Quem

- Visitante público do portfólio: indicado pelo conteúdo atual da home.
- Recrutadores, clientes ou colegas que precisam avaliar o trabalho: A confirmar.
- Pessoa responsável por atualizar projetos, textos e contato: A confirmar.

## Problema Que Resolve

Centraliza uma presença visual de portfólio com base frontend organizada para crescer sem começar
de uma página estática solta. O problema de negócio final, conversão esperada e conteúdo que será
publicado ainda estão em definição.

## Modulos Principais

- App Router em `app/` para layout e entrada da home.
- Home em `src/routes/home/` com hero, cartões e comportamento de ponteiro.
- Linha de scroll em `src/js/modules/webglScrollLine.ts`.
- Base compartilhada em `src/shared/` para ambiente, HTTP, sanitização, estilos e ícones.
- UI em `src/components/` e `src/lib/` para componentes shadcn e utilitários.
- Teste de renderização da home em `src/routes/home/home-page.test.tsx`.

## Prioridades

1. Preservar qualidade visual, responsividade e fluidez das interações.
2. Manter build, typecheck, lint e testes verdes.
3. Evoluir seções reais de portfólio sem acoplar tudo à home.
4. Tratar performance, acessibilidade básica e segurança por padrão.
5. Confirmar conteúdo, público-alvo, integrações externas e estratégia de deploy.

## A Confirmar

- Nome final do produto e grafia pública do portfólio.
- Conteúdo das seções `about`, `learn`, `skills`, `blog` e `contact`.
- Se haverá backend, CMS, formulário de contato ou analytics.
- Critérios de sucesso do portfólio e fluxo de publicação.
