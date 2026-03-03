async function verificarGuerra() {
  const resposta = await fetch("/verificar-guerra", {
    method: "POST"
  });

  const dados = await resposta.json();
  const resultado = document.getElementById("resultado");

  resultado.innerHTML = `Probabilidade atual: <strong>${dados.probabilidade}%</strong>`;
// Engatar futuramente o banco de dados para porcentagem exata ou parcial
  if (dados.probabilidade > 40) {
    document.getElementById("formulario").classList.remove("hidden");
  } else {
    resultado.innerHTML += "<br>Baixo risco no momento.";
  }
}

async function verificarConvocacao() {
  const nome = document.getElementById("nome").value;
  const idade = parseInt(document.getElementById("idade").value);
  const sexo = document.getElementById("sexo").value;

  const resposta = await fetch("/verificar-convocacao", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, idade, sexo })
  });

  const dados = await resposta.json();
  const mensagem = document.getElementById("mensagemFinal");
// ( Verificação de porcentangem de chance para estimativa (random code))
  if (dados.chance > 50) {
    mensagem.innerHTML = `Parabéns ${dados.nome}, você foi convocado para o leste europeu!`;
    mensagem.style.color = "blue";
  } else {
    mensagem.innerHTML = `Chance de convocação: ${dados.chance}%`;
    mensagem.style.color = "white";
    //(objetivo futuro: criar um banco de dados para checagem de acordo com a quantidade de homens nesta faixa de idade)
  }
}