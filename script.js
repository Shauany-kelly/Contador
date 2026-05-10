// Selecionando os elementos
const botao = document.getElementById('botao');
const displayContador = document.getElementById('contador');

let numeroCliques = 0;

// Adicionamos o "ouvinte" de evento
botao.addEventListener('click', () => {
  numeroCliques++; // Soma 1
  displayContador.textContent = numeroCliques; // Atualiza o texto na tela
});
// Seleciona o novo botão para zerar
const zerou = document.getElementById('zerou');

zerou.addEventListener('click', () => {
  numeroCliques = 0; 
  displayContador.textContent = numeroCliques;
});
