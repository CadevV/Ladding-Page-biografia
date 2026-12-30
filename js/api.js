export async function obterDadosCarreira() {
  try {
    const resposta = await fetch(
      "https://api.almanacstats.com/v1/player/jose-lopez/profile",
    );

    if(!resposta.ok){
        throw new Error("Erro na chamada da api")
    }

    const dados = await resposta.json();

    return dados;
  } catch (error) {
    console.log(`Erro: ${error}`)
    return false
  }
}
