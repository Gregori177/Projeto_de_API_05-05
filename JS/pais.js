function buscarPais(){

    let pais = document.getElementById("pais").value;

    fetch("https://restcountries.com/v3.1/name/" + pais)
    .then(resposta => resposta.json())
    .then(dados => {

        document.getElementById("nomePais").innerHTML =
            dados[0].name.common;

        document.getElementById("bandeira").src =
            dados[0].flags.png;

        document.getElementById("capital").innerHTML =
            "Capital: " + dados[0].capital[0];

        document.getElementById("populacao").innerHTML =
            "População: " + dados[0].population;

    });

}