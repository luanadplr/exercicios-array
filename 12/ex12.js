// #3 - Remova valores duplicados de um array.

const numbers = [1, 2, 2, 3, 4, 4, 5];

console.log(
  numbers.filter((number, index, array) => {
    return array.indexOf(number) === index;
  }),
);
