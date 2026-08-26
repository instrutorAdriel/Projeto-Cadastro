// listar.js (página de listagem)
//
// Aqui usamos o fetch para BUSCAR dados do servidor, em vez de enviar.
// O restante é o que vocês já sabem: criar elementos e inserir no HTML.

const corpoTabela = document.getElementById("corpoTabela");

// fetch sem "method" faz automaticamente uma requisição GET
fetch("/usuarios")
    .then(function (resposta) {
        return resposta.json();
    })
    .then(function (usuarios) {
        usuarios.forEach(function (usuario) {
            const linha = document.createElement("tr");

            const celulaNome = document.createElement("td");
            celulaNome.textContent = usuario.nome;

            const celulaEmail = document.createElement("td");
            celulaEmail.textContent = usuario.email;

            const celulaIdade = document.createElement("td");
            celulaIdade.textContent = usuario.idade;

            linha.appendChild(celulaNome);
            linha.appendChild(celulaEmail);
            linha.appendChild(celulaIdade);

            corpoTabela.appendChild(linha);
        });
    })
    .catch(function (erro) {
        console.error("Erro ao carregar usuários:", erro);
    });
