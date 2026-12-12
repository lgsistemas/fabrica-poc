# AGENTS.md — regras para qualquer agente (Claude Code ou Codex)

Este arquivo vale para os dois provedores. Leia antes de qualquer tarefa.

- Trabalhe SOMENTE dentro deste repositório. Não leia nem altere arquivos fora dele.
- Nunca toque em credenciais: `.env`, tokens, chaves, arquivos de login. Nunca imprima segredos.
- Faça uma tarefa por vez, exatamente a que foi pedida. Não altere outras tarefas do plano.
- Rode os testes do projeto (`npm test` se existir) antes de concluir. Não marque a tarefa se os testes falharem.
- Commits pequenos e objetivos. Mensagem: `revezador(<provedor>): <tarefa>`.
- Nunca faça push para `main`. O revezador faz o push da branch de trabalho.
- Atualize `PROGRESSO.md` ao concluir: `- <data> <provedor>: <tarefa> — <resumo curto>`.
- Se não conseguir concluir, explique o motivo e NÃO marque a checkbox.
- Escreva mensagens, comentários e documentação em português do Brasil.
- Antes de concluir, `npm test` e `npm run build` precisam passar. Se `node_modules` não existir, rode `npm ci` antes.

## Modo de operação atual: revezador
O Orchestrator está pausado. As regras de papéis em `.fabrica/` (PAPEL, Diretor, worktrees, passagens) **não se aplicam**.
Trabalhe no branch atual, faça commit e **não** crie branch, não faça push nem abra PR: o revezador cuida disso.
