// Seleciona o container onde as notas vão aparecer
const container = document.querySelector(".notas-container");

// Pega todas as notas do LocalStorage
let notas = JSON.parse(localStorage.getItem("minhasNotas")) || [];

// Cria cada nota na tela
notas.forEach(nota => {
    const div = document.createElement("div");
    div.className = "nota";

    // Adiciona título e conteúdo
    const titulo = document.createElement("h3");
    titulo.textContent = nota.titulo;
    div.appendChild(titulo);

    const conteudo = document.createElement("p");
    conteudo.textContent = nota.conteudo;
    div.appendChild(conteudo);

    // Define cor da nota conforme a importância
    if(nota.importancia.includes("URGENTE")) div.style.backgroundColor = "red";
    else if(nota.importancia.includes("IMPORTANTE")) div.style.backgroundColor = "orange";
    else div.style.backgroundColor = "green";

    container.appendChild(div);
});