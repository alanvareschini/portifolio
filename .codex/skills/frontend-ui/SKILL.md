---
name: frontend-ui
description: Use for frontend interface tasks in this portfolio, including layout, React components, CSS Modules, shadcn UI, responsiveness, visual polish, and design-system alignment without breaking the current hero.
---

# Frontend UI

## Quando usar

Use em tarefas de interface, layout, componentes React, CSS, responsividade, design system,
assets visuais e integração de componentes shadcn.

## Passos

1. Leia `AGENTS.md`, `docs/design-system.md` e os arquivos da rota afetada.
2. Identifique se a mudança é local da home, componente compartilhado ou componente shadcn.
3. Preserve a hero split, imagens, WebGL e breakpoints quando a tarefa não pedir alterá-los.
4. Prefira CSS Module para estilo específico de rota e tokens semânticos para UI reutilizável.
5. Revise semântica, foco, texto alternativo, contraste e `prefers-reduced-motion`.
6. Valide em viewport desktop e mobile quando houver alteração visual.

## Checklist final

- [ ] Layout conferido no escopo alterado.
- [ ] Responsividade e estados interativos conferidos.
- [ ] Mudança não criou CSS global desnecessário.
- [ ] Lint, typecheck, testes e build relevantes foram rodados.

## Erros comuns

- Mudar `global.css` para resolver problema que pertence a um CSS Module.
- Adicionar componente shadcn sem adaptar contraste ou espaçamento ao portfólio.
- Cortar rosto, canvas ou conteúdo ao ajustar containers da hero.
- Animar sem fallback para movimento reduzido.

## Entrega esperada

Liste arquivos alterados, resultado visual, cenários conferidos, comandos rodados e qualquer risco
de regressão visual pendente.
