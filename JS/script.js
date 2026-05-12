async function exibirValores() {
    try {
        //comando para fazer a requisição dos dados fetch   
        const reponse = await fetch('dados.json');
        if (!response.ok) {
            throw new Error("Não e possivel abrir o arquivo json");

        }
        //converter os dados
        const dados = await response.json();
        const nome = document.getElementById('nome');
        const idade = document.getElementById('idade');
        const status = document.getElementById('status');
        const formaçao = document.getElementById('formaçao');
        const Salario = document.getElementById('Salario');
        const emprego = document.getElementById('emprego')

        nome.innerHTML = dados.nome;
        idade.innerHTML = dados.idade;
        status.innerHTML = dados.status;
        formaçao.innerHTML = dados.formaçao;
        Salario.innerHTML = dados.Salario;
        emprego.innerHTML = dados.emprego
        


          
    }
}
exibirValores()
