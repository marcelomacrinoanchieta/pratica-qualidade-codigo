require('@testing-library/jest-dom');
const { getByRole, getByText, fireEvent } = require('@testing-library/dom');
const { calcularTotal, renderizarCarrinho } = require('./carrinho');

describe('Testes Unitários (Jest) - calcularTotal', () => {
  test('deve calcular o valor total com 15% de desconto', () => {
    expect(calcularTotal(250, 2)).toBe(500);
  });

  test('deve retornar 0 quando a quantidade for 0', () => {
    expect(calcularTotal(250, 0)).toBe(0);
  });
});

describe('Testes de Interface (Testing Library) - Carrinho', () => {
  test('deve atualizar o valor na tela ao clicar no botão Calcular Total', () => {
    // 1. Prepara o container na página simulada
    const container = document.createElement('div');
    document.body.appendChild(container);
    renderizarCarrinho(container);

    // 2. Verifica estado inicial como um usuário veria
    expect(getByText(container, 'Total: R$ 0')).toBeInTheDocument();

    // 3. Simula o clique do usuário no botão
    const botao = getByRole(container, 'button', { name: 'Calcular Total' });
    fireEvent.click(botao);

    // 4. Verifica se o texto foi atualizado corretamente
    expect(getByText(container, 'Total: R$ 425')).toBeInTheDocument();
  });
});
