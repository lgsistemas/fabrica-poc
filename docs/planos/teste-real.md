# Plano: primeira tela do controle de assinaturas

Objetivo: o site (GitHub Pages) passa a mostrar uma lista de assinaturas de exemplo com o total do mês.
Use as funções que já existem em `src/assinaturas.ts`. Cada tarefa precisa manter `npm test` e `npm run build` passando.

- [x] Mostrar na página inicial uma lista com 4 assinaturas de exemplo (nome, valor mensal em R$ e dia de vencimento), em src/main.ts, com teste da função que monta a lista
- [x] Exibir acima da lista o total mensal calculado com totalMensal e destacar as assinaturas que vencem nos próximos 7 dias usando vencendoEm, com teste
- [x] Ajustar o texto do título da página para "Minhas assinaturas" e aplicar cores e espaçamento simples na lista
- [x] Corrigir apontamentos da revisão: o destaque de vencimentos usa UTC em vez da data local e marca incorretamente assinaturas com IDs repetidos.
- [x] Corrigir apontamentos da revisão: o CI em UTC deixa passar a regressão de vencimentos perto da meia-noite
