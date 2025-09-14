//suma de numeros unicos
function sumUnique(nums) {
  // Creamos un Set para guardar los números únicos
  let unicos = new Set();

  // Recorremos el array
  for (let i = 0; i < nums.length; i++) {
    let valor = nums[i];

    // Validamos que sea un número finito (descarta NaN, Infinity, -Infinity)
    if (typeof valor === "number" && Number.isFinite(valor)) {
      unicos.add(valor); // lo guardamos en el Set (no repite valores)
    }
  }

  // Sumamos todos los valores únicos
  let suma = 0;
  for (let num of unicos) {
    suma += num;
  }

  return suma;
}

// Ejemplos de prueba
console.log(sumUnique([1, 2, 2, 3]));            // 6
console.log(sumUnique([1, '2', 2, 3, 'a']));     // 6
console.log(sumUnique([1, 1, 1]));               // 1
console.log(sumUnique([NaN, Infinity, 4]));      // 4
console.log(sumUnique([]));                      // 0
