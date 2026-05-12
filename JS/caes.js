async function buscarcao() {



    const response = await fetch("https://dog.ceo/api/breeds/image/random")
    
    const dados =  await response.json()


    document.getElementById("cachorro").src = dados.message; 
    {

    }
}

