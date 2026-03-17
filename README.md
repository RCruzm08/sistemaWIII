# 🌍 Simulador WWIII — Leste Europeu

Aplicação web de simulação humorística que calcula a **probabilidade de uma 3ª Guerra Mundial** e verifica a **chance de convocação** do usuário com base em idade e sexo. Desenvolvida com Node.js no backend e HTML/CSS/JS puro no frontend.

---

## ✨ Funcionalidades

- **Verificar Probabilidade de Guerra** — Gera aleatoriamente um percentual de risco de conflito
- **Formulário de Convocação** — Aparece apenas se o risco for alto (> 40%), pedindo nome, idade e sexo
- **Cálculo de Chance de Convocação** — Baseado em faixas etárias, aplicado apenas para o sexo masculino
- **Player de Música** — Reproduz trilha sonora temática via YouTube IFrame API, com botão play/pause

---

## 🧮 Lógica de convocação

A chance de convocação é calculada no servidor com base na idade do usuário:

| Faixa etária | Chance |
|---|---|
| 18 – 30 anos | 85% |
| 31 – 45 anos | 65% |
| 46 – 59 anos | 40% |
| Abaixo de 18 ou 60+ | 0% |

> Usuários do sexo feminino recebem automaticamente 0% de chance de convocação.

---

## 🖥️ Interface

Design com glassmorphism, gradiente azul escuro e tema militar. A tela principal exibe:

1. Botão para verificar a probabilidade de guerra
2. Resultado com o percentual gerado
3. Formulário de dados pessoais (exibido condicionalmente)
4. Mensagem final com o resultado da convocação
5. Player de música temática

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (`node --version`)

### Instalação e execução

```bash

# Instale as dependências
npm install

# Inicie o servidor
node server.js
```

Acesse no navegador: [http://localhost:3000](http://localhost:3000)

---

## 📁 Estrutura do projeto

```
sistemaWIII/
├── server.js          # Servidor Express com as rotas da API
├── package.json       # Dependências do projeto
└── public/
    ├── index.html     # Interface principal
    ├── script.js      # Lógica do frontend e chamadas à API
    └── style.css      # Estilização com glassmorphism
```

---

## 🔌 API

### `POST /verificar-guerra`

Retorna uma probabilidade aleatória de guerra.

**Response:**
```json
{ "probabilidade": 73 }
```

---

### `POST /verificar-convocacao`

Calcula a chance de convocação com base nos dados do usuário.

**Request body:**
```json
{
  "nome": "João",
  "idade": 22,
  "sexo": "masculino"
}
```

**Response:**
```json
{
  "nome": "João",
  "chance": 85
}
```

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Backend | Node.js + Express |
| Frontend | HTML, CSS, JavaScript puro |
| Música | YouTube IFrame API |
| Middleware | body-parser, cors |

---

## 🔮 Melhorias futuras

Conforme comentários no próprio código:

- Integração com banco de dados para probabilidade de guerra baseada em dados reais
- Base de dados de faixa etária populacional para convocação proporcional
- Suporte a mais cenários e regiões geográficas

---
