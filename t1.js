const form = document.getElementById('produtoForm');
const tbody = document.querySelector('#tabela tbody')
// abaixo eu criei um CRUD simples 
// começando com um array vazio e uma variavel para o ID
let produtos = [];
let proximoID = 1;

// função para criar um produto
function createProduto(nome, preco, quantidade) {
    produtos.push({id:proximoID++, nome, preco: Number(preco), quantidade: Number(quantidade)});
}
createProduto("Notebook", 7500, 10);
createProduto("PC", 4500, 10);
createProduto("tablet", 800, 20);
createProduto("celualar",3500,30);

// função para ler os produtos com preço maior que 3500
function readProdutos(){
    return produtos.filter(item => item.preco > 3500 );
};

// função para atualizar o preço do produto
function updateProduto(id, novopreco) {
    let item = produtos.find(u => u.id === id);
    if(item) {item.preco = novopreco;}
}

// função para deletar o produto pelo id
 function deleteProduto(id){
    produtos = produtos.filter(item => item.id !== id);
 }

 function render(){
    tbody.innerHTML = '';
    produtos.forEach(prod => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${prod.id}</td>
            <td>${prod.nome}</td>
            <td>${prod.preco}</td>
            <td>${prod.quantidade}</td>
            <td>
                <button onclick="editar(${prod.id})">Editar</button>
                <button onclick="remover(${prod.id})">Excluir</button>
            </td>
            `;
            tbody.appendChild(tr);
    });
 }
 form.addEventListener('submit', e=> {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const preco = parseFloat(document.getElementById('preco').value);
    const quantidade = parseInt(document.getElementById('quantidade').value,10);

    createProduto(nome, preco, quantidade);
    form.reset();
    render();
 });

 window.editar = function(id) {
    const novo = prompt("Novo preço");
    if(novo) {
        updateProduto(id, parseFloat(novo));
        render();
    }
 };

 window.remover = function(id) {
    deleteProduto(id);
    render();
 };
 render();