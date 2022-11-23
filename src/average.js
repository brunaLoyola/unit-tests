/*
  A função average recebe um array de tamanho variável e retorna a média dos valores recebidos.
  Caso a função receba algum valor não numérico ou um array vazio, o valor undefined deve ser retornado.
  Todos os resultados devem ser arredondados para valores inteiros. Ex: 4,6 vira 5; 1,3 vira 1.

  Parâmetros:
    - Um array. Exemplos: [1, 2]; [1, 2, 3, 4, 5]; [1, 2, '3']; [];
  Comportamento:
    - average([2, 2]) // Retorno: 2;
    - average([1, 1]) // Retorno: 1;
    - average([1, '2']) // Retorno: undefined;
  primeiro commit
    */

const verifica = (array) => {
  if (!array.length) { 
    throw Error;
  }

  for (let i = 0; i < array.length; i += 1) {
    if (typeof array[i] !== 'number') {
      throw Error;
    }
  }
};

const average = (array) => {
  try {
  let soma = 0;
  let media = 0;
    verifica(array);
    for (let i = 0; i < array.length; i += 1) {
      soma += array[i];
    }
  media = soma / array.length;
  media = Math.round(media);
  return media;
} catch (erro) {
    console.log(erro.message);
    return erro.message;
  }
};
module.exports = average;
