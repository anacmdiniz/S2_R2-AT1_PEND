// selecao dos elementos
let input = document.getElementById("novoItem");//pelo id
let btnAdicionar = document.getElementById("btnAdicionar");
let lista = document.getElementById("listaItens");
let mensagem = document.getElementById("mensagem");

// clique no botao
btnAdicionar.addEventListener("click", () => {

    let valor = input.value;

    if (valor !== "") {
        // cria um novo item da lista
        let li = document.createElement("li");// cria um novo elemento <li>, ainda não está na página
        li.innerText = valor;// coloca o texto digitado no input dentro do <li>
        li.classList.add("list-group-item");//estilizar o item
        lista.appendChild(li); //adiciona o elemento como filho do elemento especificado

        // limpa input e mensagem
        input.value = "";
        mensagem.innerText = "";
    } else {
        // mostra mensagem de aviso
        mensagem.innerText = "por favor, digite algum item!";
    }

});