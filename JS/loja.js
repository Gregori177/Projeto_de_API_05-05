fetch("../json/dados.json")
  .then(res => {
    if (!res.ok) {
      throw new Error("Erro ao carregar o JSON");
    }
    return res.json();
  })
  .then(dados => {
    const container = document.getElementById("produtos");

    dados.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("card");

      let alerta = "";
      let botao = "<button>Comprar</button>";

      if (produto.quantidade === 0) {
        alerta = "<p class='alerta'>Esgotado</p>";
        botao = "<button disabled>Indisponível</button>";
      } else if (produto.quantidade < 3) {
        alerta = "<p class='alerta'>Últimas unidades!</p>";
      }

      card.innerHTML = `
        <img src="../${produto.imagem}">
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>
        <p class="preco">R$ ${produto.preco}</p>
        ${alerta}

        <label>Quantidade:</label>
        <input type="number" min="1" max="${produto.quantidade}" value="1">

        ${botao}
      `;

      container.appendChild(card);
    });
  })
  .catch(err => {
    console.error(err);
    document.body.innerHTML += "<p style='color:red'>Erro ao carregar produtos</p>";
  });