const usuariosJSON = `[
    {"nome": " carlos silva ", "email": "CARLOS@EMAIL.COM", "idade": "25"}
   ,
    {"nome": "MARIA", "email": "maria@email.com", "idade": "30"},
    {"nome": "João Santos", "email": "joao@email.com", "idade": "17"}
   ]`;
   
function normalizarUsuarios(json) {
    const usuarios = JSON.parse(json);
    const resultado = [];

    for (const u of usuarios) {
        let partes = u.nome.trim().split(" ");

        let nomeNormalizado = partes
            .filter(p => p !== "")
            .map(p => p[0].toUpperCase() + p.slice(1).toLowerCase())
            .join(" ");

        let email = u.email.toLowerCase();
        let emailValido = email.includes("@") && email.includes(".");

        let idade = Number(u.idade);

        resultado.push({
            nome: nomeNormalizado,
            email,
            emailValido,
            idade,
            maiorDe18: idade >= 18
        });
    }

    return resultado
}

console.log(normalizarUsuarios(usuariosJSON))