import { focarTime, montarAcontecimentos } from "./ui.js";

const btnScrollHero = document.querySelector(".btnScrollHero");
const scrollHero = document.querySelector(".scrollHero")
const boxAcontecimentos = document.querySelector(".acontecimetoPassado")
const timesBox = document.querySelectorAll(".boxTime")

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

timesBox.forEach(el => {
  el.addEventListener('click', (e) => focarTime(e, timesBox))
})

montarAcontecimentos(boxAcontecimentos)
verificarAltura()