//ordenar por multiples campos
// sortByMany(list, specs)
// - Ordena una COPIA de "list" según varias reglas.
// - Cada regla es un objeto { key, dir } donde:
//     key: nombre de propiedad a comparar
//     dir: 'asc' (ascendente) o 'desc' (descendente)
// - No muta el array original: trabaja sobre una copia.
function sortByMany(list, specs) {
  // 1) Clonar la lista para no modificar la original
  let copia = list.slice(); // también podría ser [...list]

  // 2) Ordenar con un comparador que respeta todas las reglas
  copia.sort(function (a, b) {
    // Recorrer las reglas en orden
    for (let i = 0; i < specs.length; i++) {
      let regla = specs[i];
      let key = regla.key;
      let dir = (regla.dir === 'desc') ? -1 : 1; // desc invierte el resultado

      let va = a[key];
      let vb = b[key];

      // 3) Comparar valores: si son distintos, ya decidimos el orden
      if (va < vb) {
        return -1 * dir; // asc: -1, desc: 1
      }
      if (va > vb) {
        return 1 * dir;  // asc: 1, desc: -1
      }
      // Si son iguales, seguimos con la próxima regla
    }

    // 4) Si todas las reglas empatan, no se cambia el orden relativo
    return 0;
  });

  // Devolver la copia ya ordenada
  return copia;
}

// ===== Ejemplos de prueba =====

// Ejemplo de la consigna: ordenar usuarios por lastName asc y age desc
let usuarios = [
  { firstName: "Ana",  lastName: "García", age: 28 },
  { firstName: "Luis", lastName: "García", age: 35 },
  { firstName: "Zoe",  lastName: "Álvarez", age: 22 },
  { firstName: "Ana",  lastName: "García", age: 19 }
];

let reglas = [
  { key: "lastName", dir: "asc" }, // primero por apellido (A → Z)
  { key: "age",      dir: "desc" } // si empatan, mayor edad primero
];

let ordenados = sortByMany(usuarios, reglas);
console.log(ordenados);

