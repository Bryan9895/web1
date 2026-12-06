# Relatório de validação e testes

- **Projeto:** Sistema Web de Seleção e Reserva de Lugares
- **Atualizado em:** 06/12/2026
- **Referência:** [DRI](DRI.md)
- **Estado:** roteiro de testes preparado. Nenhum teste foi executado nesta versão. A primeira entrega válida do relatório depende de executar testes na aplicação existente. O prazo inicial indicado no enunciado é 12/12/2026.

## Procedimento

Começar cada teste em uma página recarregada, a menos que o procedimento diga para continuar outro teste. Usar o cenário inicial com A2, B4 e D6 ocupados. Registrar a data, o navegador e o resultado observado, mesmo quando diferente do esperado. Marcar como aprovado somente o que foi executado e passou. T05, T06, T07, T08, T09 e T10 incluem limites ou sequências de ações.

## Registro dos testes

| ID | RF / RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T01 | RF01 | — | Abrir a página e conferir as fileiras A a E e os números 1 a 8. | Há 40 lugares, de A1 a E8, sem códigos repetidos. | — | Não executado | Bryan William |
| T02 | RF02 | — | Clicar em A1. Clicar em A1 outra vez. | Primeiro fica selecionado; no segundo clique volta a disponível. | — | Não executado | Bryan William |
| T03 | RF03 | — | Com a página no estado inicial, tentar selecionar A2, B4 e D6. | Os três continuam ocupados, nenhum entra na seleção e o contador não muda. | — | Não executado | Bryan William |
| T04 | RF04 | — | Abrir a página. Selecionar A1 e A3. Desmarcar A1. | O resumo começa vazio com total zero, depois mostra A1 e A3 com total 2, e termina com A3 e total 1. | — | Não executado | Bryan William |
| T05 | RF05 | — | Selecionar A1, A3, A4 e A5; tentar selecionar A6. | O quinto clique mostra o aviso do limite. A6 continua disponível e o resumo mantém os quatro lugares anteriores. | — | Não executado | Bryan William |
| T06 | RF05 | — | Após o aviso do teste T05, desmarcar A5 e clicar em A6. | Desmarcar continua funcionando no limite. A6 entra e o total volta a 4. | — | Não executado | Bryan William |
| T07 | RF06 | — | Selecionar A1 e A3 e clicar em Limpar. Depois clicar em Limpar novamente. | A seleção fica vazia. A2, B4 e D6 permanecem ocupados. O segundo comando não muda nenhum estado. | — | Não executado | Bryan William |
| T08 | RF07 | — | Clicar em Confirmar com a seleção vazia. | A página exibe um aviso, sem alterar o mapa ou o resumo. | — | Não executado | Bryan William |
| T09 | RF07, RF03 | — | Selecionar A1 e A3, confirmar e tentar clicar em A1 novamente. | A confirmação menciona A1 e A3; eles ficam ocupados, o resumo zera e o novo clique não aceita A1. | — | Não executado | Bryan William |
| T10 | RF07, RF04 | — | Depois do teste T09, recarregar a página e verificar A1, A3 e o resumo. | A1 e A3 voltam a disponíveis, apenas A2, B4 e D6 começam ocupados, e o resumo volta a zero. | — | Não executado | Bryan William |
| T11 | RF01, RT02 | — | Abrir a página em uma tela estreita e verificar o mapa e os controles. | Os códigos permanecem legíveis, sem esconder lugares ou impedir o uso dos controles. | — | Não executado | Bryan William |

## Problemas e correções

Nenhum resultado observado nesta versão. Quando um teste falhar, registrar o ID, o problema, a causa confirmada, a correção e o link ou identificador do commit.

## Reexecução

Após uma correção, manter o registro inicial e acrescentar a data, o resultado após a correção e a situação do novo teste. Verificar se a alteração não quebrou funcionalidades relacionadas.

## Conclusão

Preencher depois da execução: dificuldades encontradas, problemas corrigidos, limitações da versão e aprendizado com os testes. Até 15/12, atualizar o relatório para corresponder à versão final publicada.
