/* ============================================================
   Passo a Passo Digital – Atividade Extensionista II (UNINTER)
   Autora: Mayara Lopes
   ============================================================ */

// O link do Google Forms agora fica no arquivo config.js

/* ---------- Ilustração (SVG gerado) ---------- */
function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function desenharTela(tela) {
  const alt = 42;
  const H = 44 + tela.itens.length * alt + 14;
  let s = `<svg viewBox="0 0 320 ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
  s += `<rect x="2" y="2" width="316" height="${H - 4}" rx="12" class="m-win"/>`;
  s += `<rect x="2" y="2" width="316" height="30" rx="12" class="m-bar"/><rect x="2" y="18" width="316" height="14" class="m-bar"/>`;
  s += `<circle cx="18" cy="17" r="4" class="m-dot"/><circle cx="32" cy="17" r="4" class="m-dot"/><circle cx="46" cy="17" r="4" class="m-dot"/>`;
  s += `<rect x="62" y="8" width="210" height="18" rx="9" class="m-url ${tela.urlQuente ? "m-hot" : ""}"/>`;
  s += `<text x="167" y="21" text-anchor="middle" class="m-urlt">${esc(tela.url)}</text>`;

  let y = 44;
  tela.itens.forEach(it => {
    const quente = it.quente === true ? " m-hot" : "";
    if (it.tipo === "texto") {
      s += `<text x="20" y="${y + 26}" class="m-t">${esc(it.l)}</text>`;
      if (it.quente) s += `<rect x="14" y="${y + 6}" width="292" height="30" rx="8" fill="none" class="m-hot"/>`;
    } else if (it.tipo === "campo") {
      s += `<rect x="20" y="${y + 4}" width="280" height="32" rx="8" class="m-f${quente}"/>`;
      s += `<text x="32" y="${y + 25}" class="m-ft">${esc(it.l)}</text>`;
    } else if (it.tipo === "botao") {
      s += `<rect x="20" y="${y + 4}" width="170" height="32" rx="16" class="m-b${quente}"/>`;
      s += `<text x="105" y="${y + 25}" text-anchor="middle" class="m-bt">${esc(it.l)}</text>`;
    } else if (it.tipo === "icones") {
      const n = it.l.length, larg = 280 / n;
      it.l.forEach((ic, i) => {
        const cx = 20 + larg * (i + 0.5);
        const vermelho = it.vermelho === i;
        const q = (it.quente || []).includes(i) ? " m-hot" : "";
        s += `<circle cx="${cx}" cy="${y + 20}" r="18" class="${vermelho ? "m-red" : "m-i"}${q}"/>`;
        s += `<text x="${cx}" y="${y + 26}" text-anchor="middle" font-size="18">${ic}</text>`;
      });
    }
    y += alt;
  });
  return s + "</svg>";
}

/* ---------- Progresso (salvo no próprio navegador) ---------- */
const CHAVE = "passo-a-passo-progresso";
function lerProgresso() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; }
}
function salvarProgresso(p) {
  try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch (e) { /* sem armazenamento: segue sem salvar */ }
}

/* ---------- Leitura em voz alta ---------- */
let falandoBtn = null;
function ouvir(texto, botao) {
  if (!("speechSynthesis" in window)) { botao.textContent = "Sem áudio neste aparelho"; botao.disabled = true; return; }
  const estavaFalando = falandoBtn === botao;
  window.speechSynthesis.cancel();
  if (falandoBtn) { falandoBtn.textContent = "🔊 Ouvir"; falandoBtn = null; }
  if (estavaFalando) return;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.onend = () => { botao.textContent = "🔊 Ouvir"; falandoBtn = null; };
  botao.textContent = "⏹ Parar";
  falandoBtn = botao;
  window.speechSynthesis.speak(fala);
}

/* ---------- Tela do tutorial ---------- */
const area = document.getElementById("tutorial");
const botoesEscolha = document.querySelectorAll(".escolha");

function mostrarTutorial(id) {
  const tut = TUTORIAIS[id];
  const prog = lerProgresso();
  if (!prog[id]) prog[id] = tut.passos.map(() => false);

  window.speechSynthesis && window.speechSynthesis.cancel();
  falandoBtn = null;

  botoesEscolha.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));

  area.innerHTML = `
    <h2>${tut.titulo}</h2>
    <p class="intro">${tut.intro}</p>
    <div class="progresso">
      <p id="progTexto"></p>
      <div class="barra" role="progressbar" aria-label="Seu progresso" aria-valuemin="0" aria-valuemax="${tut.passos.length}"><span id="progBarra"></span></div>
    </div>
    <ol class="passos">
      ${tut.passos.map((p, i) => `
        <li class="passo" id="passo-${i}">
          <div class="arte">
            <img class="foto" src="${esc(p.img || `images/${id}-${i + 1}.jpg`)}" alt="Foto do passo ${i + 1}: ${esc(p.t)}" loading="lazy"
                 onload="this.parentNode.classList.add('tem-foto')"
                 onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace('.jpg','.png')}else{this.remove()}">
            ${desenharTela(p.tela)}
          </div>
          <div>
            <h3><span class="num" aria-hidden="true">${i + 1}</span><span>${p.t}</span></h3>
            <p>${p.d}</p>
            <div class="acoes">
              ${p.link ? `<a class="botao-link" href="${p.link.url}" target="_blank" rel="noopener">${p.link.t} <span aria-hidden="true">↗</span><span class="so-leitor"> (abre em outra aba)</span></a>` : ""}
              <button type="button" data-ouvir="${i}">🔊 Ouvir</button>
              <label><input type="checkbox" data-feito="${i}"> Fiz este passo</label>
            </div>
          </div>
        </li>`).join("")}
    </ol>
    <div class="dica"><strong>Dica de segurança:</strong> ${tut.dica}</div>
    ${tut.links ? `<div class="sites"><h3>Sites oficiais</h3><p>Use sempre estes endereços. Eles abrem em outra aba.</p><div class="sites-lista">${tut.links.map(l => `<a class="site" href="${l.url}" target="_blank" rel="noopener"><strong>${l.t} <span aria-hidden="true">↗</span></strong><small>${l.d}</small></a>`).join("")}</div></div>` : ""}
    ${tut.problemas ? `<div class="problemas"><h3>E se der problema?</h3>${tut.problemas.map(q => `<details><summary>${q.p}</summary><p>${q.r}</p></details>`).join("")}</div>` : ""}
    <div id="parabens" class="parabens" hidden>
      <strong>Parabéns! Você terminou este tutorial.</strong>
      <p>Que tal contar como foi? <a href="#opiniao">Ir para o formulário</a>.</p>
    </div>`;

  function atualizar() {
    const feitos = prog[id].filter(Boolean).length;
    const total = tut.passos.length;
    document.getElementById("progTexto").textContent = `${feitos} de ${total} passos feitos`;
    document.getElementById("progBarra").style.width = (feitos / total * 100) + "%";
    area.querySelector(".barra").setAttribute("aria-valuenow", feitos);
    document.getElementById("parabens").hidden = feitos !== total;
    prog[id].forEach((f, i) => document.getElementById("passo-" + i).classList.toggle("feito", f));
  }

  area.querySelectorAll("[data-feito]").forEach(cx => {
    const i = Number(cx.dataset.feito);
    cx.checked = prog[id][i];
    cx.addEventListener("change", () => {
      prog[id][i] = cx.checked;
      const todos = lerProgresso();
      todos[id] = prog[id];
      salvarProgresso(todos);
      atualizar();
    });
  });
  area.querySelectorAll("[data-ouvir]").forEach(b => {
    b.addEventListener("click", () => {
      const p = tut.passos[Number(b.dataset.ouvir)];
      ouvir(`${p.t}. ${p.d.replace(/[🎤📷🔄📞]/g, "")}`, b);
    });
  });

  atualizar();
  area.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  area.focus({ preventScroll: true });
}

botoesEscolha.forEach(b => b.addEventListener("click", () => mostrarTutorial(b.dataset.id)));

/* ---------- Ajustes de acessibilidade ---------- */
let tamanho = 112.5;
try { tamanho = Number(localStorage.getItem("psd-tamanho")) || 112.5; } catch (e) {}
function aplicarTamanho() {
  document.documentElement.style.fontSize = tamanho + "%";
  try { localStorage.setItem("psd-tamanho", tamanho); } catch (e) {}
}
aplicarTamanho();
document.getElementById("mais").addEventListener("click", () => { tamanho = Math.min(160, tamanho + 12.5); aplicarTamanho(); });
document.getElementById("menos").addEventListener("click", () => { tamanho = Math.max(100, tamanho - 12.5); aplicarTamanho(); });

const btnContraste = document.getElementById("contraste");
function aplicarContraste(ligado) {
  document.body.classList.toggle("hc", ligado);
  btnContraste.setAttribute("aria-pressed", String(ligado));
  try { localStorage.setItem("psd-contraste", ligado ? "1" : "0"); } catch (e) {}
}
try { aplicarContraste(localStorage.getItem("psd-contraste") === "1"); } catch (e) {}
btnContraste.addEventListener("click", () => aplicarContraste(!document.body.classList.contains("hc")));

/* ---------- Link do formulário de feedback ---------- */
const linkForm = document.getElementById("linkForm");
if (FORM_URL.startsWith("COLE_AQUI")) {
  linkForm.hidden = true;
  document.getElementById("semForm").hidden = false;
} else {
  linkForm.href = FORM_URL;
}