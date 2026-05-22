# Code Style

## Nomes E Arquivos

- Use kebab-case para módulos e arquivos comuns: `home-page.tsx`, `safe-html.ts`.
- Preserve nomes especiais do App Router: `page.tsx` e `layout.tsx`.
- CSS Module fica junto do componente de rota com sufixo `.module.css`.
- Testes atuais usam `.test.tsx` próximos ao módulo testado.

## Componentes

- Exporte componentes React em PascalCase.
- Separe composição de página em `src/routes/` e UI reutilizável em `src/components/` ou
  `src/shared/ui/` conforme o padrão do módulo.
- Use `next/image` para imagens servidas pela aplicação quando fizer sentido.
- Isole código imperativo de canvas, WebGL ou DOM em módulos com cleanup explícito.

## Funcoes E Tipos

- Use camelCase para funções, handlers e helpers.
- Tipos e interfaces devem deixar claro o limite do módulo e os dados externos recebidos.
- Prefira validação de entrada e retornos previsíveis a casts amplos.
- Mantenha cleanup de timers, observers e listeners em efeitos React.

## Imports

- Separe imports externos, tipos e imports internos com espaço visual quando o arquivo já seguir
  esse padrão.
- O ESLint exige `import type` para imports usados somente como tipo.
- Use `@/` para `src/*`; não use o alias para arquivos fora de `src`.
- Evite caminhos longos duplicados se um módulo compartilhado já existir.

## Reuso E Duplicacao

- Procure helpers em `src/shared/lib/`, `src/lib/` e UI existente antes de criar outro.
- Extraia comportamento repetido somente quando houver reutilização ou clareza real.
- Não misture regra de negócio futura com animação ou estilo da home.

## Comentarios

- Comente cálculos visuais, fallbacks e restrições que não forem óbvios lendo o código.
- Não comente operações triviais.
- Atualize documentação quando um comentário passar a representar contrato do projeto.

## Evitar

- Segredos no código, logs ou documentação.
- `any`, casts sem justificativa e dados externos sem validação.
- Efeitos sem cleanup, listeners globais duplicados e animação sem fallback.
- Mudanças globais de CSS para resolver problema local.
- Reformatar arquivos não relacionados à tarefa.
