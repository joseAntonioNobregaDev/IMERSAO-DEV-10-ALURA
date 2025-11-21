let container = document.querySelector(".container");
let inputBusca = document.querySelector(".inputBusca");
let dados = [];

mostrarDados();

async function mostrarDados() {
    if (dados.length == 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Falha ao encontrar dados", error);
            return;
        }
    }
    exebirCards(dados);
}

function exebirCards(dados) {
    
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <img src="${dado.img}" alt="Jogo">
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Comprar</a>
        `
        container.appendChild(article);        
    }
}

function buscar() {
    container.innerHTML = "";
    const busca = inputBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => dado.nome.toLowerCase().includes(busca));
    exebirCards(dadosFiltrados);
}