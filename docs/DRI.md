# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

- **Aplicação:** Sistema Web de Seleção e Reserva de Lugares
- **Contexto:** evento acadêmico de demonstração, em um auditório fictício
- **Criação e última atualização:** 06/12/2026

| Integrante | GitHub | Responsabilidade |
| --- | --- | --- |
| Bryan William | [@Bryan9895](https://github.com/Bryan9895) | Projeto individual: requisitos, interface, JavaScript, testes e publicação. |

## 2. Descrição

O sistema é uma simulação de reserva de lugares em um auditório. A pessoa que chega à página consulta a disposição do auditório, vê os lugares já ocupados e escolhe os que quer reservar. A página indica a seleção e permite confirmá-la ou limpá-la.

O público previsto são pessoas interessadas em participar de um evento acadêmico. A aplicação roda no navegador, sem login, pagamento, servidor ou armazenamento permanente. Uma confirmação vale só para a página aberta; ao recarregar, o sistema retorna ao estado inicial.

## 3. Requisitos funcionais

| ID | Requisito verificável |
| --- | --- |
| RF01 | Mostrar os 40 lugares do auditório, cada um com um identificador próprio de A1 a E8. |
| RF02 | Selecionar um lugar disponível ao clicar nele. Clicar novamente em um lugar selecionado deve desmarcá-lo. |
| RF03 | Bloquear qualquer seleção de lugar ocupado. Tentar ativar esse lugar não deve mudar nenhum estado nem a contagem. |
| RF04 | Mostrar os identificadores selecionados e a quantidade total; iniciar a tela com a lista vazia e o total em zero. |
| RF05 | Limitar a quatro os lugares selecionados. Ao tentar escolher um quinto lugar, mostrar um aviso e manter as quatro escolhas anteriores. |
| RF06 | Limpar a seleção quando o usuário clicar em “Limpar”, sem liberar lugares ocupados. Com a seleção vazia, manter o estado da página. |
| RF07 | Confirmar a simulação somente se houver pelo menos um lugar selecionado. Exibir os identificadores confirmados, marcar esses lugares como ocupados e zerar a seleção. Se a lista estiver vazia, avisar sem alterar o mapa. |

## 4. Requisitos técnicos

| ID | Requisito |
| --- | --- |
| RT01 | Estruturar a interface com HTML semântico, incluindo cabeçalho, área principal, seções e botões para os controles. |
| RT02 | Usar CSS Flexbox para organizar o mapa e as fileiras; manter a identificação dos lugares em telas estreitas. |
| RT03 | Usar JavaScript puro para seleção, validações e atualização da página. Manter HTML, CSS e JavaScript em arquivos separados, sem frameworks. |

## 5. Decisões iniciais desta versão

| Questão | Proposta inicial |
| --- | --- |
| Quantos lugares? | 40, em cinco fileiras de oito. |
| Como identificar? | Letras A–E para fileiras e números 1–8 para lugares. |
| Como organizar? | Palco à frente, lugares em fileiras com corredor visual entre os assentos 4 e 5. |
| Como distinguir estados? | Legenda com texto “Disponível”, “Selecionado” e “Ocupado”. Usar rótulos acessíveis nos botões e não depender só de cores. A2, B4 e D6 começam ocupados no cenário de demonstração. |
| O que aparece na página? | Título do evento, palco, mapa, legenda, resumo da seleção, comandos “Limpar” e “Confirmar” e região de mensagens. |

## 6. Histórico de alterações

| Data | Alteração | Motivo |
| --- | --- | --- |
| 06/12/2026 | Primeira versão dos requisitos. | Delimitar a simulação e definir critérios antes da implementação. |
