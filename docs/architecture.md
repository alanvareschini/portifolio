# Architecture

## Stack E Limites Atuais

O projeto é um frontend Next.js com App Router. Não foram encontrados backend próprio, rotas
`app/api`, banco de dados, Dockerfile, `docker-compose`, `.env.example` ou configuração de deploy
nesta raiz.

## Estrutura De Pastas

| Caminho              | Responsabilidade atual                                          |
| -------------------- | --------------------------------------------------------------- |
| `app/`               | Entradas do App Router: `layout.tsx` e `page.tsx`.              |
| `src/app/`           | Providers compartilhados do React.                              |
| `src/routes/`        | Páginas compostas fora do diretório `app/`; hoje contém a home. |
| `src/routes/home/`   | JSX, CSS Module e teste da home.                                |
| `src/js/modules/`    | Módulos visuais imperativos; hoje a linha Three.js por scroll.  |
| `src/shared/lib/`    | Validação de ambiente, helper HTTP e sanitização HTML.          |
| `src/shared/styles/` | CSS global, tokens e imports de Tailwind/shadcn.                |
| `src/shared/ui/`     | UI reaproveitável já existente, como ícones SVG.                |
| `src/components/`    | Componentes shadcn adicionados ao projeto.                      |
| `src/lib/`           | Utilitários esperados pelos componentes shadcn.                 |
| `src/test/`          | Setup de testes.                                                |
| `public/`            | Assets públicos, imagens da hero e modelos.                     |
| `.github/workflows/` | Pipeline de qualidade.                                          |

## Fluxo Da Aplicacao

1. `app/layout.tsx` define metadata, importa o CSS global e envolve a árvore em `AppProviders`.
2. `src/app/providers.tsx` configura o `QueryClientProvider`.
3. `app/page.tsx` renderiza `HomePage`.
4. `HomePage` calcula variáveis CSS da hero, reage ao mouse em desktop, renderiza os retratos e
   inicializa `initWebGLScrollLine` no canvas.
5. `home-page.module.css` controla layout, breakpoints, fallback visual da linha e cartões de
   trabalho.

## Onde Fica Cada Coisa

- Componentes de página: `src/routes/<rota>/`.
- Componentes shadcn: `src/components/ui/`.
- Componentes compartilhados existentes: `src/shared/ui/`.
- Estilos globais e tokens: `src/shared/styles/global.css`.
- Estilos específicos de rota: CSS Module junto da rota.
- Assets acessados por URL: `public/`.
- Configuração Next/TypeScript/lint/teste: arquivos na raiz.

## Servicos, APIs E Dados

- `src/shared/lib/http.ts` fornece `fetch` JSON com métodos HTTP tipados.
- `src/shared/lib/env.ts` aceita `NEXT_PUBLIC_APP_NAME` e a URL opcional
  `NEXT_PUBLIC_API_BASE_URL`.
- Se `NEXT_PUBLIC_API_BASE_URL` não existir, o helper usa `window.location.origin`.
- Não há endpoint consumido pela home no estado atual e não há backend detectado nesta raiz.

## Configuracoes Importantes

- `tsconfig.json`: `strict`, module resolution `bundler` e alias `@/*` para `src/*`.
- `next.config.ts`: `reactStrictMode`, `typedRoutes` e remoção do header `x-powered-by`.
- `vitest.config.ts`: ambiente `jsdom`, alias `@` e setup em `src/test/setup.ts`.
- `components.json`: aliases e CSS global usados pelo shadcn.
