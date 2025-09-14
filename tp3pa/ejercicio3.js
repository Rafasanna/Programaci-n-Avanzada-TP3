//agrupar por clave o funcion
// groupBy(list, keyOrFn)
// - Agrupa los elementos de "list" en un objeto donde cada clave
//   corresponde al grupo, y su valor es un array con los ítems de ese grupo.
// - Si keyOrFn es string: usamos esa propiedad del item como clave.
// - Si keyOrFn es función: usamos el resultado de esa función como clave.
// - No mutamos la lista original.

function groupBy(list, keyOrFn) {
  // Objeto resultado donde guardaremos los grupos
  let resultado = {};

  // Recorremos todos los elementos de la lista
  for (let i = 0; i < list.length; i++) {
    let item = list[i];

    // Determinar la clave del grupo según el tipo de keyOrFn
    let clave;
    if (typeof keyOrFn === "string") {
      // Caso string: tomamos la propiedad del item
      clave = item[keyOrFn];
    } else if (typeof keyOrFn === "function") {
      // Caso función: llamamos a la función con el item
      clave = keyOrFn(item);
    } else {
      // Si no es string ni función, no sabemos agrupar: saltamos
      continue;
    }

    // Si la clave no existe (undefined o null), la saltamos para mantenerlo simple
    if (clave === undefined || clave === null) {
      continue;
    }

    // Si todavía no hay un array para esta clave, lo creamos
    if (!resultado[clave]) {
      resultado[clave] = [];
    }

    // Agregamos el item al grupo correspondiente
    resultado[clave].push(item);
  }

  // Devolvemos el objeto con los grupos
  return resultado;
}

// Ejemplos de prueba (de la consigna):
console.log(
  groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], "t")
); // { a: [{t:'a'}, {t:'a'}], b: [{t:'b'}] }

console.log(
  groupBy([6, 7, 8, 9], function (n) {
    // función simple: devuelve 'par' o 'impar'
    if (n % 2 === 0) {
      return "par";
    } else {
      return "impar";
    }
  })
); // { par: [6, 8], impar: [7, 9] }
