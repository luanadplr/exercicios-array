// #2 - Calcule o valor total do carrinho.
const cart = [
  { produto: "Notebook", preco: 3000 },
  { produto: "Mouse", preco: 100 },
  { produto: "Teclado", preco: 200 },
];

console.log(
  cart.reduce((acc, produtos) => {
    return acc + produtos.preco;
  }, 0),
);
