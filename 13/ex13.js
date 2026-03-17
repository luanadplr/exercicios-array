// #4 - Transforme um array de strings em um objeto onde a chave é a palavra e o valor é o tamanho da palavra.

const words = ["javascript", "html", "css"];

console.log(
  words.reduce((acc, palavra) => {
    acc[palavra] = palavra.length;
    return acc;
  }, {}),
);
