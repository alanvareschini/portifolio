# Deploy

## Estado Detectado

Não foi encontrado arquivo específico de deploy, Dockerfile ou configuração de provedor. Como o
projeto é Next.js com App Router, uma publicação em Vercel é a opção inicial mais direta; Docker
ou outro provedor devem ser documentados quando forem adotados.

## Caminho Provavel Em Vercel

1. Use Node 22 ou compatível com `package.json`.
2. Instale dependências com o gerenciador escolhido pelo projeto.
3. Rode build com `npm run build`.
4. Publique a aplicação Next.js e valide a home em desktop e mobile.

Essa é uma sugestão de deploy, não uma configuração já existente no repositório.

## Variaveis De Ambiente

Variáveis lidas atualmente por `src/shared/lib/env.ts`:

| Variável                   | Uso                                                     | Obrigatória |
| -------------------------- | ------------------------------------------------------- | ----------- |
| `NEXT_PUBLIC_APP_NAME`     | Nome público da aplicação; possui default `Portifolio`. | Não         |
| `NEXT_PUBLIC_API_BASE_URL` | Base opcional para o helper HTTP no navegador.          | Não         |

Não coloque segredos em variáveis `NEXT_PUBLIC_*`, pois elas podem chegar ao cliente.

## Arquivos Importantes

- `package.json`: versão de Node e scripts.
- `next.config.ts`: configuração do Next.js.
- `src/shared/lib/env.ts`: contrato de ambiente.
- `.github/workflows/ci.yml`: verificações antes de integrar mudanças.
- `public/`: imagens e assets que precisam ir junto do build.

## Antes De Publicar

- Rodar lint, typecheck, testes e build.
- Conferir hero, linha WebGL, fallbacks, imagens e navegação em viewport pequeno e grande.
- Confirmar o gerenciador de pacotes e lockfile que o deploy deve respeitar.
- Definir domínio, analytics, formulário de contato e política de ambiente se entrarem no escopo.
- Revisar performance de imagens, canvas e bundle.

## Problemas Comuns

- Node abaixo da versão requerida.
- Alias `@/` quebrado após mover arquivos fora de `src`.
- Variável pública com URL inválida falhando na validação Zod.
- Build publicado com asset removido de `public/`.
- Divergência entre instalação por `npm` e por `pnpm` enquanto os dois lockfiles existirem.
