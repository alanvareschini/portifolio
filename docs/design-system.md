# Design System

## Estado Atual

O projeto ainda não tem um design system fechado. Esta é a base inicial documentada a partir da
home atual e dos tokens presentes em `src/shared/styles/global.css`, sem alterar o layout.

## Cores Encontradas

| Uso                     | Valor observado                                           |
| ----------------------- | --------------------------------------------------------- |
| Fundo principal da home | `#ffffff` e `#fafafa`                                     |
| Texto forte da home     | `#1b1d23`, `#383c45`, `#111111`                           |
| Texto secundário        | `#8c919b` e opacidades sobre texto forte                  |
| Linha WebGL             | `#83CDEE`                                                 |
| Acentos globais legados | `#ff9d5c` e `#ffd36f`                                     |
| Superfícies e bordas    | brancos translúcidos e bordas escuras com baixa opacidade |

O shadcn adicionou tokens semânticos como `--background`, `--foreground`, `--primary`,
`--border`, `--ring` e tokens de sidebar. Ao criar UI nova, prefira tokens semânticos quando ela
precisar ser reutilizável e preserve as cores da rota quando a tarefa for ajustar a hero atual.

## Tipografia

- A base global usa `Space Grotesk` com fallback `Segoe UI` e sans-serif.
- A home usa títulos largos, pesados e com letter-spacing negativo para `designer` e `<coder>`.
- Trechos que simulam código usam fallback monoespaçado em CSS.
- Evite introduzir fontes novas sem definir impacto no carregamento e no desenho do portfólio.

## Espacamento E Layout

- A hero desktop trabalha sobre um palco de `1040px` por `600px`.
- Header atual tem altura de `92px`.
- Seções e grades atuais usam larguras máximas próximas de `1040px`.
- Use espaçamentos consistentes em múltiplos de `0.25rem` ou valores já presentes no componente
  vizinho.

## Bordas, Raios E Sombras

- Cartões e superfícies atuais usam bordas discretas de baixa opacidade.
- A home usa radius de `8px` em cartões e painéis mobile; componentes shadcn usam `--radius`.
- Sombras devem ser suaves e apoiar profundidade, sem competir com retratos ou WebGL.
- A cursor dot e a linha WebGL usam glow controlado; não espalhe glow por toda a interface.

## Componentes Recorrentes

- Header escuro com marca circular e navegação minúscula.
- Hero de duas identidades com retratos sobrepostos e foco por ponteiro.
- Cartões de trabalhos com entrada por `IntersectionObserver`.
- Canvas sticky para desenho de linha no scroll.
- Componentes shadcn novos devem ser adaptados ao padrão visual antes de entrar em páginas.

## Responsividade

- Breakpoints existentes na home: `1100px`, `920px`, `768px` e `520px`.
- Desktop mantém a interação da hero; abaixo de `920px` a composição vira fluxo em coluna.
- A cursor dot desaparece em telas menores.
- Preserve faces, legibilidade, áreas clicáveis e redução de movimento em qualquer ajuste.

## Padrao Visual Esperado

Visual premium, claro, editorial e com movimento intencional. Priorize contraste legível,
animações fluidas com fallback, composições limpas e microinterações que reforcem a narrativa do
portfólio em vez de decorar sem função.
