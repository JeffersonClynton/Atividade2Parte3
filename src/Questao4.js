const dadosSensiveis = {
    usuarios: [
    {
    cpf: "123.456.789-00",
    cartaoCredito: "5555-6666-7777-8888",
    telefone: "(11) 99999-9999",
    nome: "Fulano de Tal"
    }
    ],
    metadata: {
    ip: "192.168.1.100",
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
    }
   };

function mascararCPF(cpf) {
    return "***.***.***-" + cpf.slice(-2);
  }
  
  function mascararCartao(card) {
    return "****-****-****-" + card.slice(-4);
  }
  
  function mascararTelefone(tel) {
    const ddd = tel.slice(1, 3);
    const fim = tel.slice(-4);
    return `(${ddd}) *****-${fim}`
  }
  
  function sanitizarDados(dados) {
    const copia = JSON.parse(JSON.stringify(dados));
  
    for (const usuario of copia.usuarios) {
      usuario.cpf = mascararCPF(usuario.cpf);
      usuario.cartaoCredito = mascararCartao(usuario.cartaoCredito);
      usuario.telefone = mascararTelefone(usuario.telefone);
    }
  
    copia.metadata.token = copia.metadata.token.slice(0, 10) + "...";
  
    return copia
}

console.log(sanitizarDados(dadosSensiveis))