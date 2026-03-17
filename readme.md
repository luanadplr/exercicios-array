# Exercícios de Manipulação de Array em JS

Repositório para organizar meus estudos de array utilizando a linguagem de programação Javascript.

## Métodos Estudados

- map
- forEach
- filter
- reduce
- every
- some
- sort
- includes
- find
- indexOf

Exercícios divididos entre níveis Fácil, Intermediário e Avançado

### 🔔 Reminder

<input type="checkbox"> Estudar mais sort e indexOf

### 📝 Notes

```javascript
// No método array.reduce(), quando se quer retornar um objeto {} e gerar uma chave: valor, usando o exemplo do exercício 13:

const words = ["javascript", "html", "css"];

console.log(
  words.reduce((acc, palavra) => {
    acc[palavra] = palavra.length;
    // Com essa estrutura o acc[palavra] se torna a chave, enquanto o valor é tudo que estiver após o =.
    return acc;
  }, {}), // As chaves indica que o acc inicia com um valor de objeto vazio {}.
);
```
