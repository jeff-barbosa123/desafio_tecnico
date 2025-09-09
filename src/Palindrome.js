// ----------------------------------------------------------
// Função chamada com nome "isPalindrome"
// Essa função verifica se uma palavra ou frase é um palíndromo.
// ----------------------------------------------------------

function isPalindrome(palavra) {
  // ----------------------------------------------------------
  // 1️⃣ Normalização da palavra
  // ----------------------------------------------------------
  // A palavra recebida como parâmetro pode ter letras maiúsculas, minúsculas e espaços.
  // Precisamos padronizar antes de comparar, para garantir que a verificação seja correta.

  const normalizada = palavra.toLowerCase().replace(/\s+/g, '');
  // .toLowerCase() → Converte TODAS as letras para minúsculas
  // Exemplo: "Tennet" → "tennet"

  // .replace(/\s+/g, '') → Remove TODOS os espaços da palavra usando Regex
  // \s  → representa qualquer espaço em branco (espaço, tab, quebra de linha)
  // +   → um ou mais espaços consecutivos
  // g   → global, substitui todos os espaços na string
  // ''  → substitui os espaços por nada (remove)

  // ----------------------------------------------------------
  // 2️⃣ Inverter a palavra normalizada
  // ----------------------------------------------------------
  const invertida = normalizada.split('').reverse().join('');

  // .split('')  
  // Quebra a string em um array de caracteres
  // Exemplo: "tennet" → ['t', 'e', 'n', 'n', 'e', 't']

  // .reverse()
  // Inverte a ordem dos caracteres do array
  // Exemplo: ['t', 'e', 'n', 'n', 'e', 't'] → ['t', 'e', 'n', 'n', 'e', 't']

  // .join('')
  // Junta os caracteres novamente em uma string
  // Exemplo: ['t', 'e', 'n', 'n', 'e', 't'] → "tennet"

  // ----------------------------------------------------------
  // 3️⃣ Comparar a palavra normalizada com a invertida
  // ----------------------------------------------------------
  // Se forem iguais, significa que é um palíndromo.
  // Caso contrário, não é um palíndromo.
  return normalizada === invertida;
}

// ----------------------------------------------------------
// 4️⃣ Exportando a função
// ----------------------------------------------------------
// module.exports permite usar a função em outros arquivos do projeto Node.js
module.exports = {
  isPalindrome
};