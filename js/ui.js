import { obterDadosCarreira } from "./api.js";

const acontecimentos = [
  {
    data: { ano: 2000, data: "06 de dezembro" },
    titulo: "O nascimento",
    cont: "José Manuel Alberto López nasceu em San Lorenzo, na província de Corrientes, Argentina. Filho de uma dona de casa e de um trabalhador do setor pesqueiro, cresceu em uma pequena cidade do interior argentino.",
  },
  {
    data: { ano: 2008, data: "11 de abril" },
    titulo: "Os primeiros passos no futebol",
    cont: "Aos sete anos, começou a jogar no Club El Progreso. Pouco depois, passou pelo Atlético Saladas e chamou a atenção de observadores ligados ao Boca Juniors.",
  },
  {
    data: { ano: 2011, data: "20 de maio" },
    titulo: "Longe de casa",
    cont: "Ainda criança, deixou Corrientes para integrar as categorias de base do Independiente. Viveu com uma tia em La Plata enquanto buscava seu sonho de se tornar jogador profissional.",
  },
  {
    data: { ano: 2016, data: "20 de maio" },
    titulo: "O sonho quase acabou",
    cont: "Uma grave lesão na região do quadril dificultava até mesmo sua capacidade de caminhar. López chegou a considerar abandonar o futebol, mas decidiu continuar.",
  },
  {
    data: { ano: 2017, data: "20 de fevereiro" },
    titulo: "A dispensa e o recomeço",
    cont: "Dispensado pelo Independiente, conseguiu uma nova oportunidade após ser aprovado em um período de testes no Lanús.",
  },
  {
    data: { ano: 2019, data: "28 de fevereiro" },
    titulo: "Entre a madeira e o futebol",
    cont: "Emprestado ao Colegiales de Tres Arroyos, disputou uma liga regional amadora. Para complementar sua renda, trabalhou lixando madeira em uma fábrica de móveis. Mesmo diante das dificuldades, tornou-se artilheiro e ajudou a equipe a conquistar o acesso.",
  },
];

export function montarAcontecimentos(box) {
  for (const acon of acontecimentos) {
    const newAcotecimento = document.createElement("div");
    newAcotecimento.classList.add("boxAcontecimento");

    newAcotecimento.innerHTML = `
            <p class="boxAcontecimentoData">
                <span class="anoAcontecimento">${acon.data.ano}</span>
                <span class="acontecimentoData">${acon.data.data}</span>
            </p>
            <h3 class="titleAcontecimento">${acon.titulo}</h3>
            <p class="descAcontecimento">${acon.cont}</p>
    `;

    box.appendChild(newAcotecimento);
  }
}

export function focarTime(e, geral) {
  const time = e.currentTarget;

  for (const i of geral) {
    if (i === time) continue;
    i.classList.add("fecharTime");
    i.classList.remove("abrirTime");
  }

  if (!time.classList.contains("abrirTime")) {
    time.classList.add("abrirTime");
    time.classList.remove("fecharTime");
    return;
  }
  time.classList.remove("abrirTime");
  for (const i of geral) {
    if (i === time) continue;
    i.classList.remove("fecharTime");
  }
}

export async function colocarEstatisticas(box) {
  const result = await obterDadosCarreira();

  let estatisticas;
  if (!result) {
    estatisticas = [
      { nome: "partidas", valor: 330 },
      { nome: "Gols", valor: 84 },
      { nome: "Assistencias", valor: 26 },
    ];
  } else {
    const { apps, goals, assists } = result.data.career;
    estatisticas = [
      { nome: "partidas", valor: apps },
      { nome: "Gols", valor: goals },
      { nome: "Assistencias", valor: assists },
    ];
  }

  for (const i of estatisticas) {
    const boxEsta = document.createElement("div");
    boxEsta.classList.add("boxCarreiraNumero");

    boxEsta.innerHTML = `
    <span>${i.valor}</span>
    <p>${i.nome}</p>
  `;

    box.appendChild(boxEsta);
  }
}
