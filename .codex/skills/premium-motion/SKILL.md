---
name: premium-motion
description: Use for high-quality motion in this portfolio, including scroll animations, microinteractions, Three.js work, and evaluation of GSAP, Framer Motion, React Three Fiber, or Lenis when their cost is justified.
---

# Premium Motion

## Quando usar

Use para animações premium, scroll criativo, microinterações, transições, Three.js e decisões sobre
GSAP, Framer Motion, React Three Fiber ou Lenis.

## Passos

1. Leia `docs/visual-references.md`, `docs/design-system.md` e o código de motion existente.
2. Defina a função da animação: foco, narrativa, feedback, transição ou atmosfera.
3. Reaproveite a base atual quando bastar; o projeto já tem Three.js e linha WebGL por scroll.
4. Antes de adicionar GSAP, Framer Motion, React Three Fiber ou Lenis, confira se já existe
   dependência adequada e justifique custo, acessibilidade e manutenção.
5. Garanta cleanup de timelines, RAFs, observers, listeners, renderers e recursos WebGL.
6. Inclua fallback, responsividade e tratamento de `prefers-reduced-motion`.

## Checklist final

- [ ] Movimento tem intenção clara e duração coerente.
- [ ] Mobile, reduced motion e fallback foram considerados.
- [ ] Interação não bloqueia conteúdo, foco ou scroll.
- [ ] Performance de frame, bundle e assets foi revisada.

## Erros comuns

- Copiar referência visual literalmente.
- Empilhar bibliotecas de motion sem necessidade.
- Deixar RAF, listener ou geometria WebGL viva após unmount.
- Tornar o scroll bonito mas ilegível, instável ou nauseante.

## Entrega esperada

Descreva narrativa da animação, tecnologia usada, arquivos alterados, verificações visuais,
comandos rodados e limitações em dispositivos mais fracos.
