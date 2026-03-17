// #5 - Dado um array de pedidos, calcule quanto cada cliente gastou no total.

const orders = [
  { cliente: "Ana", total: 100 },
  { cliente: "Carlos", total: 200 },
  { cliente: "Ana", total: 50 },
  { cliente: "Carlos", total: 100 },
];

console.log(
  orders.reduce((acc, order) => {
    const { cliente, total } = order;
    acc[cliente] = acc[total] || 0 + total;
    return acc;
  }, {}),
);

// A linha acc[cliente] = acc[total] || 0 + total
// Cria uma chave no objeto, onde a chave é acc[cliente]
// E seu valor é tudo que vier após o =
