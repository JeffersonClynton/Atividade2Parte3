const produtosJSON = `{
    "itens": [
    {
    "id": 1,
    "nome": "Notebook Gamer",
    "preco": 2999.99,
    "categoria": "eletronicos",
    "tags": ["tecnologia", "computacao", "gamer"]
    },
    {
    "id": 2, 
    "nome": "Mesa Escritório",
    "preco": 450.50,
    "categoria": "moveis",
    "tags": ["escritorio", "madeira", "profissional"]
    }
    ]
   }`;

function listarProdutosForOf(json) {
    const obj = JSON.parse(json);
    const lista = [];

    for (const item of obj.itens) {
        let texto =
            item.nome + " - R$ " + item.preco.toFixed(2) + " (Categoria: " + item.categoria + ")"; lista.push(texto);
    }

    return lista;
}

console.log(listarProdutosForOf(produtosJSON))