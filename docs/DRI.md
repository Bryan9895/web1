# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

- **Aplicação:** CineDragon — Sistema Web de Seleção e Reserva de Lugares
- **Contexto:** cinema fictício com programação simulada para o projeto final de Desenvolvimento Web I.
- **Criação:** 06/12/2026 · **Última atualização:** 12/12/2026 (horário de Fortaleza)

| Integrante | GitHub | Responsabilidade |
| --- | --- | --- |
| Bryan William | [@Bryan9895](https://github.com/Bryan9895) | Projeto individual: requisitos, interface, JavaScript, testes e publicação. |

## 2. Descrição

O CineDragon simula a escolha de uma sessão de cinema e a reserva de assentos. A página inicial apresenta o projeto e os filmes. Depois de escolher o filme, a pessoa chega ao mapa de lugares e pode consultar os assentos ocupados, selecionar até quatro lugares, limpar a seleção ou confirmar a simulação.

O público previsto são pessoas que querem simular a escolha de um filme e de seus lugares, como em uma sessão de cinema. A aplicação roda no navegador, sem login, pagamento, servidor de aplicação ou armazenamento permanente. Cada página carrega o cenário inicial; não há persistência entre abas, sessões ou visitantes.

## 3. Requisitos funcionais

| ID | Requisito verificável |
| --- | --- |
| RF01 | Mostrar os 40 lugares da sala, cada um com um identificador próprio de A1 a E8. |
| RF02 | Selecionar um lugar disponível ao clicar nele. Clicar novamente em um lugar selecionado deve desmarcá-lo. |
| RF03 | Bloquear qualquer seleção de lugar ocupado. Tentar ativar esse lugar não deve mudar nenhum estado nem a contagem. |
| RF04 | Mostrar os identificadores selecionados e a quantidade total; iniciar a tela com a lista vazia e o total em zero. |
| RF05 | Limitar a quatro os lugares selecionados. Ao tentar escolher um quinto lugar, mostrar um aviso e manter as quatro escolhas anteriores. |
| RF06 | Limpar a seleção quando o usuário clicar em “Limpar”, sem liberar lugares ocupados. Com a seleção vazia, manter o estado da página. |
| RF07 | Confirmar a simulação somente se houver pelo menos um lugar selecionado. Exibir os identificadores confirmados, marcar esses lugares como ocupados e zerar a seleção. Se a lista estiver vazia, avisar sem alterar o mapa. |
| RF08 | Exibir três sessões na página inicial. Ao escolher uma, abrir o mapa de assentos com o filme e o horário correspondentes e oferecer retorno à programação. |

## 4. Requisitos técnicos

| ID | Requisito |
| --- | --- |
| RT01 | Estruturar a interface com HTML semântico, incluindo cabeçalho, área principal, seções e botões para os controles. |
| RT02 | Usar CSS Flexbox para organizar o mapa e as fileiras; manter a identificação dos lugares em telas estreitas. |
| RT03 | Usar JavaScript puro para seleção, validações e atualização da página. Manter HTML, CSS e JavaScript em arquivos separados, sem frameworks. |

## 5. Decisões de interface e funcionamento

| Questão | Proposta inicial |
| --- | --- |
| Quantos lugares? | 40, em cinco fileiras de oito. |
| Como identificar? | Letras A–E para fileiras e números 1–8 para lugares. |
| Como organizar? | Palco à frente, lugares em fileiras com corredor visual entre os assentos 4 e 5. |
| Como distinguir estados? | Legenda com texto “Disponível”, “Selecionado” e “Ocupado”. Usar rótulos acessíveis nos botões e não depender só de cores. A2, B4 e D6 começam ocupados no cenário de demonstração. |
| O que aparece em cada página? | Home com apresentação, sobre o projeto, programação e créditos. Reserva com identificação da sessão, mapa, legenda, resumo, comandos “Limpar” e “Confirmar” e mensagens. |
| Quais são as sessões? | Duna 3 às 14h, Oppenheimer às 17h e Doomsday às 20h. Os três horários são parte da simulação, não de uma programação comercial. |
| Como a sessão é identificada? | Os links da home enviam o identificador no parâmetro `sessao`. O JavaScript usa esse valor para mostrar filme e horário na reserva. |

## 6. Histórico de alterações

| Data | Alteração | Motivo |
| --- | --- | --- |
| 06/12/2026 | Primeira versão dos requisitos. | Delimitar a simulação e definir critérios antes da implementação. |
| 12/12/2026 | Contexto evoluiu de auditório acadêmico para cinema fictício; registrada a programação e a separação entre home e reserva (RF08). | Permitir a escolha da sessão antes da seleção de assentos, sem alterar o mapa, o limite ou a regra de confirmação. Referências: [`7ffc2c1`](https://github.com/Bryan9895/web1/commit/7ffc2c1089ae689069983068dd9f35cc95f0900c) e [`3f1e61b`](https://github.com/Bryan9895/web1/commit/3f1e61beb5f235bed3694a7c36617e7e1b44f7ed). |
