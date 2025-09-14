//deepEqual (objetos/arrays simples)
// deepEqual(a, b)
// - Compara en profundidad primitivos, arrays y objetos "planos" (sin funciones ni fechas).
// - Criterios de la consigna: mismo conjunto de claves; manejar null.
// - No muta los valores de entrada.


function deepEqual(a, b) {
  // Caso rápido: si son estrictamente iguales, listo
  if (a === b) {
    return true;
  }

  //  Si alguno es null (y no fueron iguales arriba), no son iguales
  if (a === null || b === null) {
    return false;
  }

  //  Si los tipos son distintos, no son iguales
  if (typeof a !== typeof b) {
    return false;
  }

  //  Arrays: ambos deben ser arrays y comparar elemento a elemento
  const esArrayA = Array.isArray(a);
  const esArrayB = Array.isArray(b);
  if (esArrayA || esArrayB) {
    // si uno es array y el otro no, no son iguales
    if (!(esArrayA && esArrayB)) {
      return false;
    }
    // misma longitud
    if (a.length !== b.length) {
      return false;
    }
    // comparar cada elemento recursivamente
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) {
        return false;
      }
    }
    return true;
  }

  //  Objetos planos: comparar claves y luego valores recursivamente
  if (typeof a === "object") {
    // Obtener claves
    const clavesA = Object.keys(a);
    const clavesB = Object.keys(b);

    // Mismo número de claves
    if (clavesA.length !== clavesB.length) {
      return false;
    }

    // Todas las claves de A deben existir en B
    for (let i = 0; i < clavesA.length; i++) {
      const k = clavesA[i];
      if (!(k in b)) {
        return false;
      }
      // Comparar valores recursivamente
      if (!deepEqual(a[k], b[k])) {
        return false;
      }
    }
    return true;
  }

  // Si llegamos acá, son tipos primitivos distintos que no pasaron ===
  return false;
}

// ===== Ejemplos de prueba 
console.log(deepEqual({ x: [1, 2] }, { x: [1, 2] })); 
console.log(deepEqual({ x: 1 }, { x: "1" }));         
console.log(deepEqual(null, null));                   
console.log(deepEqual(null, {}));                     
console.log(deepEqual([1, 2, 3], [1, 2, 3]));         
console.log(deepEqual([1, 2], [1, 2, 3]));           
console.log(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })); 
