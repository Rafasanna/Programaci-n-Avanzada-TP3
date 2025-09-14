//validador de parentesis
// isBalanced(s)
// - Devuelve true si los símbolos () [] {} están balanceados y bien anidados.
// - Usa un "stack" (pila) implementado con un array (push / pop).
function isBalanced(s) {
  // Mapa de aperturas a cierres para chequear parejas correctas
  let pares = {
    "(": ")",
    "[": "]",
    "{": "}"
  };

  //  Nuestro stack (pila) para guardar las aperturas
  let stack = [];

  //  Recorremos todos los caracteres del string
  for (let i = 0; i < s.length; i++) {
    let ch = s[i];

    // Si es apertura, la apilamos
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    }
    // Si es cierre, debe coincidir con la última apertura
    else if (ch === ")" || ch === "]" || ch === "}") {
      // Si no hay nada para cerrar, está mal
      if (stack.length === 0) {
        return false;
      }

      // Tomamos la última apertura
      let ultimaApertura = stack.pop();

      // Verificamos que el cierre coincida con esa apertura
      let cierreEsperado = pares[ultimaApertura];
      if (ch !== cierreEsperado) {
        return false;
      }
    }
    // Si aparece otro carácter, lo ignoramos (opcional).
   
  }

  //  Si al final la pila quedó vacía, todo cerró bien
  return stack.length === 0;
}

// ===== Ejemplos de prueba (de la consigna) =====
console.log(isBalanced("([]{})")); 
console.log(isBalanced("(]"));    
console.log(isBalanced("([)]"));   

