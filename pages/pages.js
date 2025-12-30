/**
 * Função para alternar a visibilidade das seções da página.
 * @param {string} idSecao - O ID da div de conteúdo a ser exibida.
 * @param {HTMLElement} elementoBotao - O elemento do botão que foi clicado.
 */
function mostrarSecao(idSecao, elementoBotao) {
  // Oculta todas as seções de conteúdo
  document.querySelectorAll('.secao-conteudo').forEach(function(secao) {
    secao.style.display = 'none';
  });

  document.querySelectorAll('.nav-button').forEach(function(botao) {
    botao.classList.remove('active');
  });

  const secaoAlvo = document.getElementById(idSecao);
  if (secaoAlvo) {
    secaoAlvo.style.display = 'flex';
  }

  if (elementoBotao) {
    elementoBotao.classList.add('active');
  }
}

document.addEventListener("DOMContentLoaded", function() {
  const primeiroBotao = document.querySelector('.nav-button');
  
  if (primeiroBotao) {
    primeiroBotao.click();
  }
});