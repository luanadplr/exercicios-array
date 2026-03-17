// #1 - Some todos os números do array usando reduce.
const numbers = [10, 20, 30, 40];
console.log(
  numbers.reduce((acc, actualNumber) => {
    return acc + actualNumber;
  }, 0),
);
