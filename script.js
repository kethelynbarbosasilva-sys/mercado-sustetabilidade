// script.js

const mensagens = [
  "Doe alimentos e espalhe solidariedade ❤️",
  "Evite desperdício e ajude o planeta 🌍",
  "Cada alimento salvo faz diferença 🍞",
  "Sustentabilidade começa nas pequenas ações ♻️",
  "Compartilhar é um ato de amor 🍎"
];

const botao = document.getElementById("btnMensagem");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {

  const aleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];

  mensagem.textContent = aleatoria;

});
