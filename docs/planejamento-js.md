# Planejamento JavaScript

- **Aplicação:** Sistema Web de Seleção e Reserva de Lugares
- **Última atualização:** 06/12/2026
- **Referências:** [DRI](DRI.md), [wireframe](wireframe.svg) e [roteiro de testes](relatorio-testes.md).

Este documento descreve a lógica prevista. Não contém código implementado nem resultados de testes.

## Estado inicial

A página terá uma lista de lugares selecionados (inicialmente vazia) e outra de ocupados (A2, B4 e D6 na demonstração). O identificador de cada botão liga a interface ao estado do respectivo lugar. Os botões de lugares indicam os estados também em texto ou no rótulo acessível. Exibir avisos em uma região que possa ser anunciada por leitores de tela.

## Tabela de funcionalidades

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
| --- | --- | --- | --- | --- | --- |
| RF02 | Clicar em lugar disponível ou selecionado | Botões do mapa e resumo | Ler o identificador do botão. Se já estiver selecionado, remover o lugar; caso contrário, validar a disponibilidade e o limite antes de adicioná-lo. Atualizar mapa e resumo após a mudança. | Eventos de clique; `dataset`, listas, `includes()`, condicionais, `classList` e função de atualização. | Bryan William |
| RF03 | Tentar escolher um lugar ocupado | Botões do mapa e região de mensagens | Verificar a lista de ocupados antes de alterar a seleção. Para um lugar ocupado, manter as listas e o resumo como estão e indicar indisponibilidade. Após uma confirmação, a mesma regra vale para os lugares recém-ocupados. | `includes()`, condicionais e `textContent`. | Bryan William |
| RF04 | Abrir a página ou mudar a seleção | Lista de identificadores e contador | Iniciar com zero e indicação de lista vazia. Após selecionar, desmarcar, limpar ou confirmar, ler a seleção atual e mostrar quantidade e identificadores. | `length`, `join()`, `textContent` e função de atualização. | Bryan William |
| RF05 | Tentar escolher um quinto lugar | Botões do mapa e aviso | Permitir desmarcar mesmo com quatro lugares ativos. Para adicionar, verificar se a lista já tem quatro; nesse caso dar aviso sem mudar o mapa. Liberar uma vaga ao desmarcar. | `length`, condicionais e `textContent`. | Bryan William |
| RF06 | Clicar em “Limpar” | Botão Limpar, mapa, contador e lista | Esvaziar somente a seleção e redesenhar os estados; preservar os lugares ocupados. Se já estiver vazia, não alterar nenhum lugar. | Evento de clique, listas, `classList` e função de atualização. | Bryan William |
| RF07 | Clicar em “Confirmar” | Botão Confirmar, mapa, painel e aviso | Se a seleção estiver vazia, avisar e manter o estado. Caso contrário, guardar os identificadores para o aviso, adicionar os lugares à lista de ocupados, esvaziar a seleção e atualizar a tela. | Eventos, condicionais, listas, `join()`, `classList` e `textContent`. | Bryan William |

O RF01 prevê os botões do mapa definidos no HTML, sem lógica JavaScript para gerar lugares nesta versão.

## Ordem de implementação

1. Montar o mapa estático e verificar a identificação individual de cada botão (RF01).
2. Implementar a seleção e a proteção dos lugares ocupados (RF02 e RF03).
3. Acrescentar o resumo e o limite de seleção (RF04 e RF05).
4. Implementar limpar e confirmar (RF06 e RF07).
5. Executar testes e registrar apenas os resultados realmente observados. Cobrir também o quinto clique, a confirmação vazia e o clique em um lugar recém-confirmado.

## Como conferir cada etapa antes do próximo commit

| Etapa | Como verificar |
| --- | --- |
| Interface e mapa | Contar os 40 lugares e conferir o corredor, os controles e os três estados (T01 e T11). |
| Cliques e resumo | Selecionar, desmarcar e tentar escolher um ocupado; a lista e o total devem refletir apenas lugares selecionados (T02 a T04). |
| Limite e ações | Tentar o quinto lugar, limpar e confirmar com e sem seleção (T05 a T10). |
| Publicação | Depois de testar a versão final, colocar o link do GitHub Pages no README. |

Se uma decisão mudar durante o desenvolvimento, atualizar primeiro o DRI ou o planejamento correspondente e registrar o motivo. O wireframe é uma referência de organização, não uma exigência de cores ou acabamento.

## Revisões

| Data | Requisitos | Mudança | Motivo |
| --- | --- | --- | --- |
| 06/12/2026 | RF02–RF07 | Planejamento inicial. | Registrar as decisões antes de escrever a lógica e criar uma referência para testes. |
