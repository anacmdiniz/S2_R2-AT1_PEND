// seleciona o campo de texto pelo id
let nomeUsuario = document.getElementById("nomeUsuario");
// seleciona o botão entrar
let btnEntrar = document.querySelector("#btnEntrar");
// seleciona o parágrafo onde a mensagem será exibida
let mensagem = document.getElementById("mensagem");
// adiciona um evento de clique no botão
btnEntrar.addEventListener("click", () => {

    // verifica se o campo de nome não está vazio
    if (nomeUsuario.value != "") {
        // mostra uma mensagem com o nome digitado
        mensagem.innerText = "olá, " + nomeUsuario.value + ", que nome lindo!";

    } else {
        // mostra uma mensagem pedindo para digitar um nome
        mensagem.innerText = "Por favor, digite um nome.";
    }

});