// Exercício 5 - Botão de contato que abre um modal
const botaoContato = document.getElementById("botao-contato");
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fechar-modal");

botaoContato.addEventListener("click", function () {
  modal.classList.remove("escondido");
});

fecharModal.addEventListener("click", function () {
  modal.classList.add("escondido");
});

// Fecha o modal clicando fora da caixinha
modal.addEventListener("click", function (evento) {
  if (evento.target === modal) {
    modal.classList.add("escondido");
  }
});
