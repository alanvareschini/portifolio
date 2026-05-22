---
name: debugging
description: Use to investigate portfolio bugs and failures such as broken imports, build or runtime errors, invalid JSON, CORS issues, WebGL regressions, logs, and test failures before applying a minimal fix.
---

# Debugging

## Quando usar

Use para bugs, logs, erros de import, build, runtime, JSON inválido, CORS, testes quebrados,
assets ausentes e regressões visuais difíceis de localizar.

## Passos

1. Leia o erro completo e tente reproduzir com o menor comando ou cenário possível.
2. Consulte `docs/debugging.md`, diff local e histórico da área afetada.
3. Separe causa de sintoma: import, ambiente, resposta HTTP, estado React, CSS, asset ou WebGL.
4. Inspecione logs de terminal, console do navegador e Network sem expor dados sensíveis.
5. Faça a menor correção que elimina a causa e adicione teste quando a regressão puder voltar.
6. Rode validações proporcionais e explique o que foi reproduzido.

## Checklist final

- [ ] Causa raiz ou hipótese mais forte foi registrada.
- [ ] Correção é localizada e não mascara o erro.
- [ ] Logs e mensagens de erro continuam úteis.
- [ ] Validações e cenário manual foram documentados.

## Erros comuns

- Alterar vários módulos antes de reproduzir o bug.
- Tratar JSON parse sem verificar status e conteúdo da resposta.
- Culpar WebGL sem testar fallback, viewport e suporte do navegador.
- Ignorar conflito entre servidor `dev`, build e cache gerado.

## Entrega esperada

Entregue causa, correção, arquivos alterados, comandos rodados, evidência de reprodução e riscos
que ainda precisam de confirmação.
