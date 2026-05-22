---
name: performance
description: Use for performance work in this portfolio, including LCP, CLS, INP, image and video loading, bundle size, lazy loading, React rendering, WebGL cost, and scroll smoothness.
---

# Performance

## Quando usar

Use para otimizar LCP, CLS, INP, imagens, vídeos, bundle, lazy loading, carregamento inicial,
scroll, canvas e custo de animações.

## Passos

1. Defina o gargalo observado e a métrica afetada antes de otimizar.
2. Inspecione hero, `next/image`, assets em `public/`, WebGL e imports pesados como `three`.
3. Preserve estabilidade visual: tamanhos reservados, proporções e prioridades de assets críticos.
4. Reduza trabalho no main thread, listeners e renders desnecessários sem sacrificar legibilidade.
5. Use carregamento tardio apenas para conteúdo não crítico e mantenha fallback acessível.
6. Compare antes/depois com build, cenário manual e ferramenta de medição disponível.

## Checklist final

- [ ] Métrica ou sintoma alvo foi declarado.
- [ ] Imagens e assets críticos têm estratégia de carregamento clara.
- [ ] Mudança não introduziu CLS nem regressão mobile.
- [ ] Bundle, WebGL e animações foram considerados.

## Erros comuns

- Lazy load no asset que define o LCP.
- Remover dimensões e causar salto de layout.
- Otimizar microcódigo sem medir o custo do asset ou canvas dominante.
- Aumentar dependências de motion para uma interação simples.

## Entrega esperada

Relate mudança, hipótese/medição, arquivos alterados, comandos rodados e tradeoffs de qualidade
visual versus custo de carregamento.
