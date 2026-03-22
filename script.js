const inputTitulo = document.getElementById("nome-nota");
const inputConteudo = document.getElementById("conteudo-da-nota");
const botoesImportancia = document.querySelectorAll(".importancia button");

let importanciaSelecionada = "NORMAL"; // padrão

// Selecionar importância ao clicar no botão
botoesImportancia.forEach(botao => {
    botao.addEventListener("click", () => {
        importanciaSelecionada = botao.textContent;
        alert("Importância selecionada: " + importanciaSelecionada);
    });
});

// Criar a nota
const criarNota = () => {
    if(inputTitulo.value.trim() === "" && inputConteudo.value.trim() === "") return;

    // Pega notas existentes do LocalStorage
    let notas = JSON.parse(localStorage.getItem("minhasNotas")) || [];

    // Adiciona nova nota
    notas.push({
        titulo: inputTitulo.value,
        conteudo: inputConteudo.value,
        importancia: importanciaSelecionada
    });

    // Salva no LocalStorage
    localStorage.setItem("minhasNotas", JSON.stringify(notas));

    // Limpa campos
    inputTitulo.value = "";
    inputConteudo.value = "";
    importanciaSelecionada = "NORMAL";
    alert("Nota criada com sucesso!");
};

// Vincula botão "Adicionar Nota" à função
document.getElementById("adicionar").addEventListener("click", criarNota);