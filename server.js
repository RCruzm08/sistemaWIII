const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

function calcularProbabilidadeGuerra() {
  return Math.floor(Math.random() * 100);
}

function calcularChanceConvocacao(idade) {
  if (idade >= 60) return 0;

  // Idade ideal entre 18-30 (fator pontual de retorno)
  if (idade >= 18 && idade <= 30) return 85;// base da 1 guerra e 2
  if (idade > 30 && idade <= 45) return 65;
  if (idade > 45 && idade < 60) return 40;

  return 0;
}

app.post("/verificar-guerra", (req, res) => {
  const probabilidade = calcularProbabilidadeGuerra();
  res.json({ probabilidade });
});

app.post("/verificar-convocacao", (req, res) => {
  const { nome, idade, sexo } = req.body;

  let chance = 0;

  if (sexo === "masculino" && idade >= 18) {
    chance = calcularChanceConvocacao(idade);
  }

  res.json({ nome, chance });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000"); // local host padrão de abertura node.js(node server.js)
});