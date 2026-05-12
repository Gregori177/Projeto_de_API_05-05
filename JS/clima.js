async function vertemperatura() {
    const cidade = document.getElementById("cidade").value;
    const key = "67f74f9a00d86a3250139d289150049b";
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=${key}`)
    const dados = await response.json()
    
    document.getElementById('maxima').value = dados.main.temp_max
    document.getElementById('minima').value = dados.main.temp_min
    document.getElementById('vento').value = dados.wind.speed
    document.getElementById('ar').value = dados.main.humidity
     const imagem = document.getElementById("img")
    
     imagem.src = `https://openweathermap.org/payload/api/media/file/${dados.weather[0].icon}.png`
}