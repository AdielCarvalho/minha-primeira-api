const input = document.querySelector("#cep");
const btnBuscar = document.querySelector("#btnBuscar");
const resultado = document.querySelector("#resultado");

btnBuscar.addEventListener("click", buscarCep);


// Função principal
function buscarCep() {
    const cep = input.value.replace(/\D/g, "").trim();

    if (cep === "") {
        resultado.innerHTML = "Digite um CEP válido!";
        return;
    }

    if (cep.length !== 8) {
        resultado.innerHTML = "O CEP deve conter 8 números!";
        return;
    }

    consultarCep(cep);
}


// Função que faz a requisição
function consultarCep(cep) {

    fetch(`https://cep.awesomeapi.com.br/json/${cep}`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("CEP não encontrado");
            }
            return resposta.json();
        })
        .then(dados => {
            exibirCep(dados);
        })
        .catch(() => {
            resultado.innerHTML = "CEP não encontrado ou inválido!";
        });
}


// Função para exibir na tela
function exibirCep(dados) {
    resultado.innerHTML = `
        <h2>Resultado:</h2>
        <p><strong>CEP:</strong> ${dados.cep}</p>
        <p><strong>Endereço:</strong> ${dados.address}</p>
        <p><strong>Bairro:</strong> ${dados.district}</p>
        <p><strong>Cidade:</strong> ${dados.city}</p>
        <p><strong>Estado:</strong> ${dados.state}</p>
    `;
}