// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {

  const inputNumero1  = document.getElementById('numero1');
  const inputNumero2  = document.getElementById('numero2');
  const botaoSomar    = document.getElementById('botao-somar');
  const areaResultado = document.getElementById('resultado');
  const valorResultado = document.getElementById('valor-resultado');

  // Soma os dois números e exibe o resultado
  function calcularSoma() {
    const numero1 = parseFloat(inputNumero1.value);
    const numero2 = parseFloat(inputNumero2.value);

    if (isNaN(numero1) || isNaN(numero2)) {
      alert('Por favor, preencha os dois campos com números válidos.');
      return;
    }

    const soma = numero1 + numero2;
    valorResultado.textContent = soma;
    areaResultado.classList.add('visivel');
  }

  // Clique no botão
  botaoSomar.addEventListener('click', calcularSoma);

  // Pressionar Enter em qualquer campo também calcula
  inputNumero1.addEventListener('keydown', (e) => { if (e.key === 'Enter') calcularSoma(); });
  inputNumero2.addEventListener('keydown', (e) => { if (e.key === 'Enter') calcularSoma(); });

});
