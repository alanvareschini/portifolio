# Debugging

## Roteiro Curto

1. Leia o erro completo no terminal e no console do navegador.
2. Confira `git diff` e os arquivos mais próximos da mudança.
3. Rode o script mais barato que reproduz o problema.
4. Corrija a causa raiz e rode a sequência de qualidade relevante.

## Erros Comuns E Onde Olhar

| Sintoma                              | Investigar                                                                             |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| Import `@/...` não encontrado        | `tsconfig.json`, caminho real sob `src/`, capitalização e arquivo exportado.           |
| Erro de build Next                   | `app/layout.tsx`, `app/page.tsx`, imports globais, CSS e assets em `public/`.          |
| Hero com imagem ou split estranho    | `src/routes/home/home-page.tsx`, CSS Module e imagens da hero em `public/images/`.     |
| Linha WebGL falha ou some            | `src/js/modules/webglScrollLine.ts`, suporte WebGL, canvas e fallback CSS.             |
| JSON inesperado em requisição        | Network tab, `src/shared/lib/http.ts`, status HTTP e corpo retornado pela API externa. |
| Variável de ambiente inválida        | `src/shared/lib/env.ts` e variáveis `NEXT_PUBLIC_*`.                                   |
| Teste jsdom quebra em API do browser | mocks/fallbacks, `src/test/setup.ts` e o teste do módulo.                              |

## Comandos Uteis

- Desenvolvimento: `npm run dev`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Testes: `npm run test`
- Build: `npm run build`
- Busca de uso: `rg "termo" app src`
- Lista de arquivos: `rg --files app src public`

## Logs

- Erros de compilação e runtime do Next aparecem no terminal do servidor local.
- Erros de interação e rede aparecem no console e na aba Network do navegador.
- Em CI, compare o comando que falhou com `.github/workflows/ci.yml`.
- Evite logar tokens, payloads sensíveis ou dados pessoais ao investigar.

## Build E Runtime

- Confirme versão do Node e dependências instaladas.
- Não assuma que warning e erro têm a mesma causa; reproduza com o comando que falhou.
- Se `next dev` e `next build` forem executados ao mesmo tempo sobre a mesma pasta `.next`, reinicie
  o servidor local antes de concluir que a mudança quebrou o CSS ou o bundler.

## API E CORS

- Não há backend local detectado. O helper HTTP aceita uma base opcional por
  `NEXT_PUBLIC_API_BASE_URL`.
- Para CORS, verifique origem, método, headers, credenciais e configuração do servidor externo;
  não masque o problema apenas no frontend.
- Para respostas JSON, confira status e `Content-Type` antes de chamar o parse.

## Docker E Banco

- Docker, compose, migrations e banco não foram detectados neste projeto.
- Se o erro vier de uma integração futura, primeiro localize a configuração real antes de rodar
  comandos destrutivos.
