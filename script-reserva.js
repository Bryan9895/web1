const sessoes = new Map([
  ["ainda-estou-aqui", "Ainda Estou Aqui · 14h"],
  ["oppenheimer", "Oppenheimer · 17h"],
  ["que-horas-ela-volta", "Que Horas Ela Volta? · 20h"],
]);
const sessao = sessoes.get(new URLSearchParams(location.search).get("sessao"));
if (sessao) {
  document.title = sessao + " | CinePass";
  document.querySelector("#evento").textContent =
    "Reserva de lugares · Simulação";
  document.querySelector(".topo h1").textContent = sessao;
}

const LIMITE = 4;
const assentos = document.querySelectorAll("[data-assento]");
const ocupados = Array.from(
  document.querySelectorAll(".assento.ocupado"),
  (botao) => botao.dataset.assento,
);
const selecionados = [];

const total = document.querySelector("#total-selecionados");
const resumo = document.querySelector("#assentos-selecionados");
const mensagem = document.querySelector("#mensagem");
const limpar = document.querySelector("#limpar");
const confirmar = document.querySelector("#confirmar");

function atualizarTela() {
  for (const botao of assentos) {
    const lugar = botao.dataset.assento;
    const ocupado = ocupados.includes(lugar);
    const selecionado = selecionados.includes(lugar);
    const estado = ocupado
      ? "ocupado"
      : selecionado
        ? "selecionado"
        : "disponível";

    botao.classList.toggle("ocupado", ocupado);
    botao.classList.toggle("selecionado", selecionado);
    botao.setAttribute("aria-label", "Assento " + lugar + ": " + estado);
    botao.setAttribute("aria-pressed", String(selecionado));
    botao.setAttribute("aria-disabled", String(ocupado));
    botao.textContent = selecionado ? lugar + " ✓" : lugar;
    botao.disabled = false;
  }

  total.textContent = selecionados.length;
  resumo.textContent = selecionados.length
    ? selecionados.join(", ")
    : "Nenhum lugar selecionado.";
}

function alternarAssento(lugar) {
  if (ocupados.includes(lugar)) {
    mensagem.textContent = "O assento " + lugar + " já está ocupado.";
    return;
  }

  const indice = selecionados.indexOf(lugar);
  if (indice !== -1) {
    selecionados.splice(indice, 1);
  } else if (selecionados.length === LIMITE) {
    mensagem.textContent = "Você pode selecionar até " + LIMITE + " lugares.";
    return;
  } else {
    selecionados.push(lugar);
  }

  mensagem.textContent = "";
  atualizarTela();
}

for (const botao of assentos) {
  botao.addEventListener("click", () => alternarAssento(botao.dataset.assento));
}

limpar.addEventListener("click", () => {
  if (selecionados.length === 0) return;

  selecionados.length = 0;
  atualizarTela();
  mensagem.textContent = "Seleção limpa.";
});

confirmar.addEventListener("click", () => {
  if (selecionados.length === 0) {
    mensagem.textContent = "Selecione pelo menos um lugar antes de confirmar.";
    return;
  }

  const lugares = selecionados.join(", ");
  ocupados.push(...selecionados);
  selecionados.length = 0;
  atualizarTela();
  mensagem.textContent = "Reserva simulada: " + lugares + ".";
});

atualizarTela();
limpar.disabled = false;
confirmar.disabled = false;
mensagem.textContent = "";
