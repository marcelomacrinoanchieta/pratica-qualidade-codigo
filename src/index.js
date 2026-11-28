let nomeProduto = 'Teclado Mecânico';
const preco = 250;
// const taxaDesconto = 0.15

function calcularTotal(valor, quantidade) {
  if (quantidade === 0) {
    return 0;
  }
  let total = valor * quantidade;
  return total;
}

console.log(
  'Produto: ' + nomeProduto + ' | Total: R$ ' + calcularTotal(preco, 2)
);
