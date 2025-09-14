//frecuencia de palabras
// wordFreq(text)
// - Devuelve un objeto con la frecuencia de cada palabra en el texto.
// - Ignora mayúsculas/minúsculas (case-insensitive).
// - Elimina puntuación básica: [ , . : ; ! ? ].
// - Usa un objeto plano { palabra: frecuencia }.
function wordFreq(text) {
  // 1) Normalizamos el texto
  let limpio = text
    .toLowerCase()                 // pasamos a minúsculas
    .replace(/[.,:;!?]/g, "");     // quitamos puntuación básica

  //  Dividimos en palabras (por espacios)
  let palabras = limpio.split(/\s+/);

  //  Creamos el objeto resultado
  let resultado = {};

  //  Recorremos todas las palabras
  for (let i = 0; i < palabras.length; i++) {
    let palabra = palabras[i];

    // Si la palabra está vacía (ej. texto vacío), la saltamos
    if (palabra === "") {
      continue;
    }

    // Si ya estaba en el resultado, sumamos 1
    if (resultado[palabra]) {
      resultado[palabra] += 1;
    }
    // Si no estaba, la iniciamos en 1
    else {
      resultado[palabra] = 1;
    }
  }

  // 5) Devolvemos el objeto con las frecuencias
  return resultado;
}

// ===== Ejemplos de prueba =====
console.log(wordFreq("Hola, hola! chau.")); 


console.log(wordFreq("JavaScript es Genial, genial!"));


console.log(wordFreq("Uno, dos; tres: UNO uno"));

