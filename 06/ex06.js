const products = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 },
];

// #1 - Dado o array de produtos, retorne apenas os nomes dos produtos.

products.forEach((product) => console.log(product.nome));

// #2 - Filtre apenas os produtos com preço maior que 100.

console.log(products.filter((product) => product.preco > 100));

// #3 - Retorne o produto com id = 2.

console.log(products.find((product) => product.id === 2));

// #4 - Verifique se existe algum produto com preço maior que 3000.

console.log(products.some((product) => product.preco > 3000));

// #5 - Verifique se todos os produtos custam mais que 50.

console.log(products.every((product) => product.preco > 50));
