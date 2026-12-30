import { colocarEstatisticas, focarTime, montarAcontecimentos } from "./ui.js";

const btnScrollHero = document.querySelector(".btnScrollHero");
const scrollHero = document.querySelector(".scrollHero");
const boxAcontecimentos = document.querySelector(".acontecimetoPassado");
const timesBox = document.querySelectorAll(".boxTime");
const estatisticas = document.querySelector(".numerosCarreira");

function descerTela() {
  window.scrollBy({
    top: window.innerHeight,
    behavior: "smooth",
  });
}

function verificarAltura() {
  if (window.scrollY > 100) {
    scrollHero.classList.add("hidden");
  } else {
    scrollHero.classList.remove("hidden");
  }
}

function atualizarInterface() {
  colocarEstatisticas(estatisticas);
  montarAcontecimentos(boxAcontecimentos);
  verificarAltura();
}

window.addEventListener("scroll", verificarAltura);
btnScrollHero.addEventListener("click", descerTela);

timesBox.forEach((el) => {
  el.addEventListener("click", (e) => focarTime(e, timesBox));
});

atualizarInterface()