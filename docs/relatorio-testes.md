# Relatório de validação e testes — CineDragon

- **Aplicação:** CineDragon — Sistema Web de Seleção e Reserva de Lugares
- **Última atualização:** 12/12/2026 (horário de Fortaleza)
- **Versão avaliada:** [`3f1e61b`](https://github.com/Bryan9895/web1/commit/3f1e61beb5f235bed3694a7c36617e7e1b44f7ed)
- **Referências:** [DRI](DRI.md), [planejamento JavaScript](planejamento-js.md) e [wireframe](wireframe.svg).
- **Responsável pelo projeto:** Bryan William. **Execução registrada aqui:** testes automatizados no Chromium 158.0.8127.0, com Playwright, em cópia local da aplicação; não são testes manuais atribuídos ao integrante.

## Procedimento

A execução usou os arquivos HTML, CSS e JavaScript da aplicação e um navegador Chromium real. Foram feitas verificações em desktop (1366 px) e em larguras de 320, 360 e 768 px. O estado inicial contém A2, B4 e D6 ocupados. A página foi recarregada entre cenários independentes; os testes encadeados mantiveram o estado até o passo de recarga. Os cliques nos lugares anunciados como indisponíveis foram acionados pelo DOM para verificar a proteção da aplicação.

## Registro dos testes

| ID | RF / RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T01 | RF01, RT02 | 12/12/2026 | Abrir Duna 3 e enumerar os botões do mapa. | 40 assentos distintos de A1 a E8, organizados em fileiras com Flexbox. | Todos os 40 códigos foram encontrados na ordem esperada, sem repetições. A fileira usa `display: flex`. | Aprovado | Bryan William |
| T02 | RF02 | 12/12/2026 | Clicar em A1 duas vezes. | Primeiro clique seleciona; o segundo desmarca. | A1 alternou de selecionado para disponível. | Aprovado | Bryan William |
| T03 | RF03 | 12/12/2026 | Acionar A2, B4 e D6 no cenário inicial. | Nenhum dos três entra na seleção. | Os três continuaram ocupados e o contador permaneceu em 0. | Aprovado | Bryan William |
| T04 | RF04 | 12/12/2026 | Selecionar A1 e A3 e depois desmarcar A1. | Mostrar dois lugares, depois apenas A3 com total 1. | O contador mostrou 2 e depois 1. O resumo final mostrou somente A3. | Aprovado | Bryan William |
| T05 | RF05 | 12/12/2026 | Selecionar A1, A3, A4 e A5 e tentar selecionar A6. | Avisar sobre o limite sem selecionar o quinto lugar. | O aviso indicou o limite de quatro; A6 não foi selecionado e o total ficou em 4. | Aprovado | Bryan William |
| T06 | RF05 | 12/12/2026 | Após T05, desmarcar A5 e clicar em A6. | A6 entra no lugar de A5 e o total volta a 4. | A6 ficou selecionado e o contador voltou a 4. | Aprovado | Bryan William |
| T07 | RF06 | 12/12/2026 | Selecionar A1 e A3 e clicar duas vezes em Limpar. | Esvaziar a seleção, preservando os três ocupados, mesmo no segundo clique. | O total ficou em 0 e A2, B4 e D6 permaneceram ocupados. | Aprovado | Bryan William |
| T08 | RF07 | 12/12/2026 | Clicar em Confirmar com a seleção vazia. | Avisar que é preciso selecionar pelo menos um lugar, sem criar uma reserva. | A mensagem pediu a seleção de pelo menos um lugar. | Aprovado | Bryan William |
| T09 | RF07, RF03 | 12/12/2026 | Selecionar A1 e A3, confirmar e tentar acionar A1. | Mostrar os lugares confirmados, zerar a seleção e bloquear nova seleção de A1. | A confirmação listou A1 e A3. O contador zerou e A1 passou a ser informado como ocupado. | Aprovado | Bryan William |
| T10 | RF07, RF04 | 12/12/2026 | Recarregar depois do teste T09. | A1 e A3 disponíveis novamente, seleção zerada e três ocupados iniciais. | A1 e A3 voltaram a disponíveis, o contador ficou em 0 e havia três ocupados. | Aprovado | Bryan William |
| T11 | RF01, RT02 | 12/12/2026 | Abrir a reserva em 320, 360 e 768 px, selecionar e confirmar A1. | O mapa cabe na tela e os controles continuam utilizáveis. | Os 40 botões permaneceram dentro da largura da tela, sem rolagem horizontal; foi possível confirmar A1 em todas as larguras. | Aprovado | Bryan William |
| T12 | RF08 | 12/12/2026 | Abrir cada filme na home; conferir o título da reserva e voltar por Filmes. | Aparecer o filme e horário correspondentes, com retorno à programação. | Duna 3 às 14h, Oppenheimer às 17h e Doomsday às 20h abriram as reservas certas. O link Filmes voltou à programação. | Aprovado | Bryan William |

## Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| T12 | Na revisão do código da versão anterior, dois links do cartaz não correspondiam a nenhuma sessão do mapa de títulos da reserva. | A programação tinha sido atualizada no HTML, mas o mapa de sessões do JavaScript ainda trazia os identificadores anteriores. | O JavaScript passou a reconhecer os identificadores `duna3` e `doomsday` usados na home. | [`7ffc2c1`](https://github.com/Bryan9895/web1/commit/7ffc2c1089ae689069983068dd9f35cc95f0900c) |

Não foram encontradas reprovações na execução automatizada da versão avaliada. O problema acima foi identificado por leitura do código anterior; não é apresentado como teste automatizado reprovado.

## Reexecução

| Teste | Data | Resultado após a correção | Situação |
| --- | --- | --- | --- |
| T12 | 12/12/2026 | Os três links do cartaz abriram as sessões certas. Após a revisão do cabeçalho e do rodapé, o retorno à programação continuou funcionando. | Aprovado |
| T01–T11 | 12/12/2026 | Regressão executada após a revisão visual. Mapa, seleção, bloqueios, limite, limpeza, confirmação, recarga e layout estreito mantiveram o comportamento previsto. | Aprovado |

## Conclusão

O principal ponto de atenção foi manter a programação da home e os identificadores que o JavaScript lê na página de reserva coerentes. Testar caminhos menos comuns, como tentar um quinto assento, confirmar sem seleção e recarregar após confirmar, ajuda a verificar se o estado do mapa permanece consistente. A aplicação é uma simulação: os lugares confirmados valem somente na página aberta e o mapa retorna ao estado inicial ao recarregar. Não há reserva real, pagamento nem armazenamento permanente. A compatibilidade em outros navegadores não foi avaliada neste registro.
