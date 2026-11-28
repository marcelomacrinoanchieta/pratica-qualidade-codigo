function calcularTotal(valor, quantidade, taxaDesconto = 0.15) {
  if (quantidade <= 0) {
    return 0;
  }
  return valor * quantidade * (1 - taxaDesconto);
}

function renderizarCarrinho(container) {
  container.innerHTML = `
    <div>
      <h1>Carrinho de Compras</h1>
      <button id="btn-calcular">Calcular Total</button>
      <p data-testid="resultado">Total: R$ 0</p>
    </div>
  `;

  const botao = container.querySelector('#btn-calcular');
  const resultado = container.querySelector('[data-testid="resultado"]');

  botao.addEventListener('click', () => {
    const total = calcularTotal(250, 2);
    resultado.textContent = `Total: R$ ${total}`;
  });
}

module.exports = { calcularTotal, renderizarCarrinho };
