// aplicado função ao botão adicionar
const botaoAddTarefa = document.getElementById('criarTarefa');
const lista = document.getElementById('lista');
const input = document.getElementById('pesquisa');

// criação da Lista
botaoAddTarefa.addEventListener('click', function () {
    adicionarTarefa();
});

//adicionar a tarefa
function adicionarTarefa() {
    const tarefaTexto = input.value.trim();
    if (tarefaTexto !== '') {
        const criarLista = document.createElement('li');
        criarLista.innerText = tarefaTexto;
        lista.appendChild(criarLista);
        input.value = '';
    }
}

// adicionar tarefa com a tecla Enter
input.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        adicionarTarefa();
    }
});

//selecionar item
lista.addEventListener('click', pintaVermelho);
function pintaVermelho(event) {
    let itemSelecionadoAnterior = document.querySelector('.vermelho');
    let itemAtual = event.target;
    
    if (itemSelecionadoAnterior && itemSelecionadoAnterior !== itemAtual) {
        itemSelecionadoAnterior.classList.remove('vermelho');
    }
    itemAtual.classList.toggle('vermelho');
}

lista.addEventListener('dblclick', function (event) {
    if (event.target.classList.contains('completed')) {
        event.target.classList.remove('completed');
    } else {
        event.target.classList.add('completed');
    }
});

// Remover apenas 1 item
const botaoRemoverItem = document.getElementById('removerItem');
botaoRemoverItem.addEventListener('click', function() {
    const itemSelecionado = document.querySelector('.vermelho');
    if (itemSelecionado) {
        itemSelecionado.remove();
        alert('Item removido com sucesso!');
    } else {
        alert('Nenhum item está selecionado para remover.');
    }
});


// Remover toda a lista
const botaoRemover = document.getElementById('apagarTudo');
botaoRemover.addEventListener('click', function () {
    if (lista.childElementCount == 0) {
        alert('A lista já se encontra vazia');
    } else {
        lista.innerHTML = '';
        alert('Todos os itens foram removidos com sucesso!');
    }
});

// Salvar tarefas
const botaoSalvar = document.getElementById('salvarItem');
botaoSalvar.addEventListener('click', function () {
    localStorage.setItem('listaDeTarefas', lista.innerHTML);
    alert('Lista salva com Sucesso!');
});

// Salvar a lista ao atualizar
window.onload = function () {
    const tarefasSalvas = localStorage.getItem('listaDeTarefas');
    if (tarefasSalvas) {
        lista.innerHTML = tarefasSalvas;
    }
};