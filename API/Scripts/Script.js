const btn = document.getElementById("btnPost");
const titulo = document.getElementById("titulo");
const conteudo = document.getElementById("conteudo");
const erro = document.getElementById("erro");
const spinner = document.getElementById("spinner");

btn.addEventListener("click", carregarPost);

async function carregarPost() {

    const id = Math.floor(Math.random() * 100) + 1;

    erro.textContent = "";
    titulo.textContent = "";
    conteudo.textContent = "";

    spinner.classList.remove("hidden");

    try {

        const resposta = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao buscar o post");
        }

        const dados = await resposta.json();

        titulo.textContent = dados.title;
        conteudo.textContent = dados.body;

    } catch (e) {

        erro.textContent =
            "Não foi possível carregar o post. Verifique sua internet e tente novamente.";

    } finally {

        spinner.classList.add("hidden");

    }
}