# AGENTS.md

## Objetivo

Manter e evoluir o portfólio frontend sem quebrar a hero interativa, a linha WebGL, a
responsividade ou a base de qualidade já configurada.

## Stack Detectada

- Next.js 15 com App Router, React 19 e TypeScript estrito.
- Tailwind CSS v4/PostCSS, CSS Modules e shadcn/Radix para UI.
- Three.js para a linha WebGL da home.
- React Query, Zod e DOMPurify como libs de base.
- Vitest + Testing Library, ESLint, Prettier e GitHub Actions.
- Backend, banco de dados, Docker e deploy configurado: não detectados nesta raiz.

## Pastas Principais

- `app/`: layout e páginas do App Router.
- `src/routes/`: composição visual das páginas.
- `src/components/`: componentes adicionados pelo shadcn.
- `src/shared/`: libs, estilos e UI compartilhada.
- `src/js/modules/`: módulos visuais em JavaScript/Three.js.
- `public/`: imagens e assets públicos.
- `docs/`: documentação operacional do projeto.

## Comandos

- Instalar: `npm install`
- Rodar local: `npm run dev`
- Build: `npm run build`
- Produção local após build: `npm run start`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Testes: `npm run test`
- Formatar: `npm run format`
- Conferir formatação: `npm run format:check`

O README e a CI usam `npm`. Existem também arquivos do `pnpm`; confirme o gerenciador antes de
trocar lockfiles ou comandos em automações.

## Regras De Código

- Leia os arquivos próximos da mudança antes de editar.
- Use o alias `@/` apenas para arquivos sob `src/`.
- Prefira componentes pequenos, tipos explícitos em fronteiras e CSS Modules para estilos da rota.
- Preserve o padrão atual de Prettier, ESLint e nomes em kebab-case fora dos arquivos do App Router.
- Comente somente decisões não óbvias.

## Segurança

- Nunca grave senhas, tokens, chaves ou dados pessoais no repositório.
- Valide dados externos e variáveis de ambiente; mantenha a sanitização ao renderizar HTML.
- Não relaxe headers, CORS, autenticação ou validações sem explicar o risco.
- Trate assets, dependências e APIs externas como entradas não confiáveis.

## Não Quebrar

- Não altere layout, animações, imagens, rotas ou comportamento existente fora do escopo pedido.
- Verifique desktop e mobile quando tocar a home, a hero, WebGL, estilos ou assets.
- Preserve fallback e `prefers-reduced-motion` ao mexer em animações.
- Não apague arquivos existentes nem reverta mudanças do usuário sem pedido explícito.

## Fluxo De Trabalho

1. Antes: inspecione estrutura, scripts, diffs locais, testes e arquivos afetados.
2. Durante: faça mudanças mínimas, explique riscos e mantenha documentação atualizada quando a
   arquitetura mudar.
3. Depois: rode lint, typecheck, testes e build quando existirem; registre falhas ou verificações
   não executadas.
4. Na entrega: liste arquivos alterados, resumo da mudança, comandos rodados e riscos pendentes.
