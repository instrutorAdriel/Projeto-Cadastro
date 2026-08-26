// script.js (página de cadastro)
//
// Este arquivo reaproveita exatamente o que vocês já aprenderam:
// getElementById, .value, addEventListener e alert.
// A única novidade é o fetch, que envia esses dados para o servidor.

const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoIdade = document.getElementById("idade");
const botao = document.getElementById("botaoCadastrar");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {
    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const idade = campoIdade.value.trim();

    // Mesma validação que já fazíamos na calculadora de combustível
    if (nome === "" || email === "" || idade === "") {
        alert("Preencha todos os campos antes de cadastrar.");
        return;
    }



    // Monta um objeto JS com os dados do formulário
    const novoUsuario = {
        nome: nome,
        email: email,
        idade: Number(idade)
    };

    // fetch: envia os dados para a rota POST /cadastrar do server.js
    fetch("/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoUsuario)
    })
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            mensagem.textContent = "Usuário " + dados.nome + " cadastrado com sucesso!";
            mensagem.style.color = "green";

            // Limpa os campos para o próximo cadastro
            campoNome.value = "";
            campoEmail.value = "";
            campoIdade.value = "";
        })
        .catch(function (erro) {
            mensagem.textContent = "Erro ao cadastrar. Tente novamente.";
            mensagem.style.color = "red";
            console.error(erro);
        });
});
