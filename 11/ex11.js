// #2 - Ordene os produtos do mais caro para o mais barato.

const products = [
  { nome: "Celular", preco: 2000 },
  { nome: "TV", preco: 4000 },
  { nome: "Fone", preco: 300 },
];

console.log(products.sort((a, b) => b.preco - a.preco));
