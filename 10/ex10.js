// #1 - Agrupe usuários por idade.

const usuarios = [
  { nome: "Ana", idade: 20 },
  { nome: "Carlos", idade: 30 },
  { nome: "Maria", idade: 20 },
  { nome: "João", idade: 30 },
];

const getNameUserPerAge = (users, age) => {
  return users.filter((user) => user.idade === age).map((user) => user.nome);
};

const newObject = {
  20: getNameUserPerAge(usuarios, 20),
  30: getNameUserPerAge(usuarios, 30),
};

console.log(newObject);
