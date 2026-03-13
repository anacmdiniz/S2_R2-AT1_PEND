// selecao
let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar"); 
let listaTarefas = document.getElementById("listaTarefas"); // <ul> da lista
let mensagem = document.getElementById("mensagem");// msg

// evento de clique no botao
btnAdicionar.addEventListener("click", () => {

    let texto = inputTarefa.value;// lê o texto digitado no input

    //se o campo está vazio
    if (texto === "") {
        mensagem.innerText = "tarefa vazia!!";// mostra aviso
        mensagem.classList.remove("text-success");// remove qualquer classe de sucesso anterior
        mensagem.classList.add("text-danger");// adiciona classe de erro do Bootstrap
    } else {
        // cricao <li>
        let li = document.createElement("li");      
        li.innerText = texto;// insere o texto digitado
        li.classList.add("list-group-item");  

        listaTarefas.appendChild(li);// adiciona o <li> dentro da <ul>

        inputTarefa.value = "";// limpa o campo input

        // sucesso
        mensagem.innerText = "tarefa adicionada!!";
        mensagem.classList.remove("text-danger"); // remove qualquer classe de erro anterior
        mensagem.classList.add("text-success"); 
    }

});