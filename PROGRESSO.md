# PROGRESSO

Memória compartilhada entre o Claude Code e o Codex. Quando um provedor fica sem cota,
o outro lê este arquivo para saber o que já foi feito e continuar do mesmo ponto.

Regras: uma linha por tarefa concluída, sempre no fim do arquivo, no formato
`- <data> <provedor>: <tarefa> — <resumo curto>`. Não apague linhas antigas.

- 2026-12-12 claude: Mostrar na página inicial lista com 4 assinaturas de exemplo — montarLista/formatarReais em src/main.ts, renderização no DOM e testes em tests/lista.test.ts
- 2026-12-12 claude: Exibir total mensal acima da lista e destacar vencimentos em 7 dias — montarResumo em src/main.ts (totalMensal + vencendoEm) com testes em tests/lista.test.ts
- 2026-12-12 codex: Ajustar título e estilo da lista — título ‘Minhas assinaturas’ e cores e espaçamento simples na lista
- 2026-12-12 codex: Corrigir apontamentos da revisão: o destaque de vencimentos usa UTC em vez da data local e marca incorretamente assinaturas com IDs repetidos. — data local no resumo e destaque por assinatura
- 2026-12-12 claude: Corrigir apontamentos da revisão: o CI em UTC deixa passar a regressão de vencimentos perto da meia-noite — testes agora rodam em America/Sao_Paulo (vitest.config.ts + tests/setup-fuso.ts) e há teste de guarda do fuso
