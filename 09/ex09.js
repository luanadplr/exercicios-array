// #3 - Conte quantos números pares existem no array.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(numbers.filter((number) => number % 2 === 0).length);

/// Usando o Reduce

console.log(
  numbers.reduce((acc, actualNumber) => {
    if (actualNumber % 2 === 0) {
      return acc + 1;
    }

    return acc;
  }, 0),
);
