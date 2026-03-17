// #1 - Crie um array com 5 números e imprima cada número no console usando forEach.

const numeros_ex1 = [1, 2, 3, 4, 5];
console.log("Exercício #1:");
numeros_ex1.forEach((numero, index) =>
  console.log(`Índice ${index}: ${numero}`),
);

console.log("-------------------");

// #2 - Crie um novo array contendo cada número multiplicado por 2 usando map.

const numeros_ex2 = [1, 2, 3, 4, 5];
console.log("Exercício #2:");
console.log(numeros_ex2.map((numero) => numero * 2));

console.log("-------------------");

// #3 - Filtre apenas os números maiores que 10.

const numeros_ex3 = [5, 12, 8, 20, 3, 15];
console.log("Exercício #3:");
console.log(numeros_ex3.filter((numero) => numero > 10));

console.log("-------------------");

// #4 - Verifique se o número 7 existe no array.
const numeros_ex4 = [1, 3, 5, 7, 9];
console.log("Exercício #4:");
console.log(numeros_ex4.includes(7));

console.log("-------------------");

// #5 - Retorne o primeiro número maior que 10.
const numeros_ex5 = [4, 6, 11, 3, 20];
console.log("Exercício #5:");
console.log(numeros_ex5.find((numero) => numero > 10));

console.log("-------------------");

// INTERMEDIÁRIO

const produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 },
];

// #1 - Dado o array de produtos, retorne apenas os nomes dos produtos.
console.log("Exercício #2.1");
console.log(produtos.map((produto) => produto.nome));

console.log("-------------------");

// #2 - Filtre apenas os produtos com preço maior que 100.
console.log("Exercício #2.2");
console.log(produtos.filter((produto) => produto.preco > 100));

console.log("-------------------");

// #3 - Retorne o produto com id = 2.
console.log("Exercício #2.3");
console.log(produtos.find((produto) => produto.id === 2));

console.log("-------------------");

// #4 - Verifique se existe algum produto com preço maior que 3000.
console.log("Exercício #2.4");
console.log(produtos.some((produto) => produto.preco > 3000));

console.log("-------------------");

// #5 - Verifique se todos os produtos custam mais que 50.
console.log("Exercício #2.5");
console.log(produtos.every((currentValue) => currentValue.preco > 50));

console.log("-------------------");

// Intermediário/Avançado

// #1 - Some todos os números do array usando reduce.
const numeros_ex201 = [10, 20, 30, 40];
console.log("Exercício #3.1");
console.log(
  numeros_ex201.reduce((acc, vAtual) => {
    return acc + vAtual;
  }, 0),
);

console.log("-------------------");

// #2 - Calcule o valor total do carrinho.
const carrinho = [
  { produto: "Notebook", preco: 3000 },
  { produto: "Mouse", preco: 100 },
  { produto: "Teclado", preco: 200 },
];
console.log("Exercício #3.2");
console.log(
  carrinho.reduce((acc, produto) => {
    return acc + produto.preco;
  }, 0),
);

console.log("-------------------");

// #3 - Conte quantos números pares existem no array.
const numeros_ex203 = [1, 2, 3, 4, 5, 6, 7, 8];
console.log("Exercício #3.3");
console.log(numeros_ex203.filter((numero) => numero % 2 === 0).length);

console.log("-------------------");

// AVANÇADOO

// #1 - Agrupe usuários por idade.

const usuarios = [
  { nome: "Ana", idade: 20 },
  { nome: "Carlos", idade: 30 },
  { nome: "Maria", idade: 20 },
  { nome: "João", idade: 30 },
];

/* Resultado esperado
{
  20: ["Ana", "Maria"],
  30: ["Carlos", "João"]
}

Objeto separado por idade contendo somente o nome de cada usuário

*/

const separarPorIdade = (lista, idade) => {
  return lista
    .filter((usuario) => usuario.idade === idade)
    .map((usuario) => usuario.nome);
};
const novaListaUsuarios = {
  20: separarPorIdade(usuarios, 20),
  30: separarPorIdade(usuarios, 30),
};

console.log(novaListaUsuarios);

console.log("-------------------");

// #2 - Ordene os produtos do mais caro para o mais barato.

const produtosExAvancado = [
  { nome: "Celular", preco: 2000 },
  { nome: "TV", preco: 4000 },
  { nome: "Fone", preco: 300 },
];

// Resultado esperado: [TV, Celular e Fone]

console.log(produtosExAvancado.sort((a, b) => b.preco - a.preco));

console.log("-------------------");

// #3 - Remova valores duplicados de um array.

const numeros_ex303 = [1, 2, 2, 3, 4, 4, 5];
console.log(
  numeros_ex303.filter((num, index, array) => {
    return array.indexOf(num) === index;
  }),
);
