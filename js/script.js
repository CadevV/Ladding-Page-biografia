import { montarAcontecimentos } from "./ui.js";

const btnScrollHero = document.querySelector(".btnScrollHero");
const scrollHero = document.querySelector(".scrollHero")
const boxAcontecimentos = document.querySelector(".acontecimetoPassado")

function descerTela() {
  window.scrollBy({
    top: window.innerHeight,
    behavior: "smooth",
  });
}

function verificarAltura(){
    if(window.scrollY > 100){
        scrollHero.classList.add("hidden")
    } else {
        scrollHero.classList.remove("hidden")
    }
}

window.addEventListener("scroll", verificarAltura)
btnScrollHero.addEventListener("click", descerTela);

montarAcontecimentos(boxAcontecimentos)
verificarAltura()