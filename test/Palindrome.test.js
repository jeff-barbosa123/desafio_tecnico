// test/Palindrome.test.js

// 1) Importa APENAS a função isPalindrome do módulo ../src/Palindrome.js
//    - As chaves { ... } indicam "desestruturação": pegamos só a função exportada.
const { isPalindrome } = require('../src/Palindrome');

// 2) (Opcional) Objeto para consolidar os resultados das chamadas.
//    - Isso facilita imprimir um "resumo" no final e reutilizar os valores.
const resultadosPalindromo = {};

// ------------------------------
// 3) Testando a função de palíndromo
// ------------------------------
//    - Cada chamada retorna um booleano (true/false).
//    - Também salvamos o retorno no objeto 'resultadosPalindromo' para o resumo.

console.log(
  "Teste palíndromo - hannah:",
  (resultadosPalindromo.hannah = isPalindrome("hannah"))
); // esperado: true

console.log(
  "Teste palíndromo - Tennet:",
  (resultadosPalindromo.Tennet = isPalindrome("Tennet"))
); // esperado: true

console.log(
  "Teste palíndromo - ovo:",
  (resultadosPalindromo.ovo = isPalindrome("ovo"))
); // esperado: true

console.log(
  "Teste palíndromo - Recife:",
  (resultadosPalindromo.Recife = isPalindrome("Recife"))
); // esperado: false

// 4) (Opcional) Imprime um resumo consolidado com todos os resultados
console.log("\nResumo de resultados:", resultadosPalindromo);

/*
Como rodar:
> node test/Palindrome.test.js

Saída esperada:
Teste palíndromo - hannah: true
Teste palíndromo - Tennet: true
Teste palíndromo - ovo: true
Teste palíndromo - Recife: false

Resumo de resultados: { hannah: true, Tennet: true, ovo: true, Recife: false }
*/