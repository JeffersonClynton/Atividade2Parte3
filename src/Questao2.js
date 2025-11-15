const texto = "JavaScript é uma linguagem de programação. JavaScript é versátil e JavaScript é poderoso.";

function analisarTexto(texto) {
    const palavras = texto.replace(/[.,]/g, "").split(" ");

    let totalPalavras = palavras.length;

    let freq = {};
    let soma = 0;

    for (const p of palavras) {
        soma += p.length;
        freq[p] = (freq[p] || 0) + 1;
    }

    let listaFreq = [];
    for (const p in freq) {
        listaFreq.push({ palavra: p, frequencia: freq[p] });
    }

    return {
        totalPalavras,
        frequenciaPalavras: listaFreq,
        tamanhoMedioPalavras: Number((soma / totalPalavras).toFixed(1))
    }
}

console.log(analisarTexto(texto))