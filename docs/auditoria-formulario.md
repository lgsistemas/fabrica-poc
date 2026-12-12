# Auditoria estática do formulário de assinaturas

## Escopo e método

Revisão defensiva do [PR #4](https://github.com/lgsistemas/fabrica-poc/pull/4), de autoria de Claude, no commit `c5141cb0f74fce6744a005d74813a384b5986255`. O escopo inclui prevenção de XSS, validação de nome, valor mensal e dia de vencimento, além da criação, atualização e remoção de elementos do DOM.

Conferi o SHA obtido do fork e a base comum com a `main` (`e3cc79e2511d4b08df9ed87a299a486d05c67cd3`). Li o diff completo com `git diff` e os arquivos com `git show`. Segui os dados dos campos até a lista em memória, o cálculo do total e a saída no DOM. Todas as linhas abaixo se referem ao commit auditado, inclusive as de `index.html` e `src/assinaturas.ts`, que já existiam na base.

## Achado de severidade baixa — perda de precisão no valor mensal

**Evidência.** Em `src/main.ts:33`, o campo de valor aceita texto. Em `src/validacao.ts:16-19,25-26`, a expressão regular limita a fração a duas casas, mas permite qualquer quantidade de dígitos na parte inteira. A conversão para `Number` ocorre antes das verificações de finitude e sinal. Um número pode passar por ambas mesmo depois de perder centavos.

Por exemplo, `9007199254740992,01` e `9007199254740992,00` convertem-se para o mesmo `Number`. Essa diferença se perde porque, a partir de 2⁵³, o próximo número representável fica pelo menos duas unidades adiante.

**Impacto.** O formulário armazena o valor já arredondado e o usa tanto no item quanto no total (`src/main.ts:45,57,69-73`). O arredondamento da soma em `src/assinaturas.ts:8-14` e a formatação em `src/validacao.ts:29-31` não recuperam a diferença. A severidade é baixa porque o caso exige valores extremos e afeta a lista local da POC, sem transação financeira no fluxo examinado.

**Correção sugerida.** Definir um teto de negócio para valor e total. Converter as partes inteira e fracionária do texto em centavos, completando a fração até duas casas. Verificar se o valor em centavos e a soma acumulada são inteiros seguros e estão dentro do teto antes de incluir o item. Somar em centavos e formatar em reais na exibição. Cobrir o teto, um centavo acima e a soma que ultrapassa o limite.

## Evidências dos controles

### Entrada e envio

- `src/main.ts:29-36,63-74` cria o formulário com `novalidate`. O manipulador cancela o envio padrão, lê os três campos e chama `validarEntrada`. Se houver erro, retorna antes de alterar a lista. O código gera o identificador localmente.
- `src/validacao.ts:8-14,21-26` remove espaços nas extremidades, exige nome de 1 a 60 unidades UTF-16 e aceita apenas um ou dois dígitos para o dia, com valor inteiro de 1 a 31. Essas verificações independem dos atributos HTML dos campos.
- `src/validacao.ts:16-19` normaliza vírgula para ponto e exige valor decimal positivo e finito. Rejeita sinal, expoente, múltiplos separadores e mais de duas casas decimais. A limitação de precisão está descrita no achado.

### XSS e manipulação do DOM

- `index.html:8-9` e `src/main.ts:76-81` ligam o módulo ao contêiner fixo `#app`. A função `el` cria elementos com `createElement` e atribui o texto por `textContent` (`src/main.ts:7-16`). Na lista, o nome, o valor formatado e o dia entram como texto do item (`src/main.ts:42-45`). Assim, caracteres de marcação no nome permanecem texto.
- `src/main.ts:14,18-25,29-40,46` usa `setAttribute` com nomes de atributos definidos pelo código. O nome digitado compõe o valor de `aria-label` do botão de remoção. Esse atributo fornece um rótulo acessível. O usuário não escolhe a tag, a chave do atributo, uma URL ou um manipulador de evento.
- `src/main.ts:42-54,63-65,76` registra os eventos com `addEventListener`, remove pelo identificador gerado e recompõe a lista com nós por `append` e `replaceChildren`. As mensagens de erro e o total também usam `textContent` (`src/main.ts:55-60,66-68`). Nesse percurso, nenhuma entrada passa por interpretação como HTML ou código.

## Cobertura e recomendações preventivas

`tests/validacao.test.ts:6-22,29-33` cobre normalização, rejeições e formatação. O caso das linhas 23-26 confirma que o validador preserva uma string com marcação. Ele não monta a interface. A evidência de prevenção de XSS vem da leitura das operações de escrita no DOM.

Recomenda-se adicionar um teste de interface com texto inerte contendo sinais de menor e maior, verificando o texto literal, a estrutura do item e o rótulo do botão. Em futuras mudanças na função `el`, manter sob controle do código as tags e as chaves de atributos. Essas recomendações não representam falhas observadas.

## Limites e conclusão

A revisão foi estática, sem checkout, incorporação ou execução do PR #4, sem ataques e sem testes de exploração. Na branch de documentação baseada na `main` em `e3cc79e`, os 12 testes de 2 arquivos passaram com `npm.cmd test` e o build passou com `npm.cmd run build`. Essas validações não exercitaram o formulário nem os testes adicionados pelo PR #4.

No SHA examinado, identifiquei **um achado de baixa severidade** na validação monetária. Não identifiquei caminho de XSS nem manipulação insegura do DOM no fluxo analisado. A conclusão se restringe à POC em memória e às formas de saída descritas acima.
