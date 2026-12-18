/* ============================================================
   Navegação: abrir um tutorial esconde a página inicial e
   mostra o botão "Voltar ao início".
   (Arquivo separado para não mexer no script.js, onde fica o link do formulário.)
   ============================================================ */
(function () {
  const area = document.getElementById("tutorial");
  const escolhas = document.querySelectorAll(".escolha");
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function botaoVoltar(extra) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "voltar " + (extra || "");
    b.innerHTML = '<span aria-hidden="true">←</span> Voltar ao início';
    b.addEventListener("click", () => {
      if (history.state && history.state.tutorial) history.back();
      else irParaInicio();
    });
    return b;
  }

  function irParaInicio() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    document.body.classList.remove("em-tutorial");
    area.innerHTML = "";
    escolhas.forEach(b => b.setAttribute("aria-pressed", "false"));
    window.scrollTo({ top: 0, behavior: reduz ? "auto" : "smooth" });
    const primeiro = document.querySelector(".escolha");
    if (primeiro) primeiro.focus({ preventScroll: true });
  }

  function aoAbrirTutorial() {
    document.body.classList.add("em-tutorial");
    area.prepend(botaoVoltar("voltar-topo"));
    area.append(botaoVoltar("voltar-fim"));
    history.pushState({ tutorial: true }, "", "#tutorial");
    window.scrollTo({ top: 0 });
    area.focus({ preventScroll: true });
  }

  // Roda depois do clique tratado pelo script.js (que monta o tutorial)
  escolhas.forEach(b => b.addEventListener("click", aoAbrirTutorial));

  // Botão "voltar" do celular/navegador também leva ao início
  window.addEventListener("popstate", () => {
    if (document.body.classList.contains("em-tutorial")) irParaInicio();
  });

  // Link "Ir para o formulário" (no fim do tutorial) continua funcionando:
  // o formulário fica visível mesmo com o tutorial aberto.
})();