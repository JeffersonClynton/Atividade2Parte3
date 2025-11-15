const queryString = "categoria=eletronicos&preco=500&marca=samsung&avaliacao=4.5";

function parseQueryString(query) {
    const pares = query.split("&");
    const obj = {};
  
    for (const par of pares) {
      const [chave, valorBruto] = par.split("=");
  
      let valor = valorBruto;
  
      if (!isNaN(valorBruto)) {
        valor = Number(valorBruto);
      }
  
      obj[chave] = valor;
    }
  
    return obj
}

console.log(parseQueryString(queryString))