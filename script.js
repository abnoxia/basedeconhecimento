const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector("#iniciarBusca");
let dados = [];
 
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao buscar os dados:", error);
    }
}

function renderizarCards(cards) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (const dado of cards) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = /*html*/ `
         <h2>${dado.nome}</h2>
         
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}"target="_blank">Saiba mais</a> `
        cardContainer.appendChild(article);
    }
}

function Buscar() {
    const termoPesquisado = searchInput.value.toLowerCase();
    const resultadoBusca = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoPesquisado) ||
        dado.data_criacao.toLowerCase().includes(termoPesquisado) ||        // Verifica se o dado possui tags e se alguma delas corresponde à pesquisa
        (dado.tags && dado.tags.some(tag => tag.toLowerCase().includes(termoPesquisado)))
    );
    renderizarCards(resultadoBusca);
}

window.addEventListener("load", carregarDados);
searchButton.addEventListener("click", Buscar);
searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        Buscar();
    }
});