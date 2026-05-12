let valorDolar = 0;

fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL")
.then(resposta => resposta.json())
.then(dados => {

    valorDolar = parseFloat(dados.USDBRL.bid);

    document.getElementById("cotacao").innerHTML =
        "1 Dólar = R$ " + valorDolar.toFixed(2);

});

function converterParaDolar(){

    let real = document.getElementById("real").value;

    let resultado = real / valorDolar;

    document.getElementById("resultadoDolar").innerHTML =
        "Valor em dólar: US$ " + resultado.toFixed(2);

}

function converterParaReal(){

    let dolar = document.getElementById("dolar").value;

    let resultado = dolar * valorDolar;

    document.getElementById("resultadoReal").innerHTML =
        "Valor em real: R$ " + resultado.toFixed(2);

}