//seleccionar propiedades
function pick(obj, keys) {
  let resultado = {};

  for (let i = 0; i < keys.length; i++) {
    let clave = keys[i];

    if (clave in obj) {
      resultado[clave] = obj[clave];
    }
  }

  return resultado;
}

// Ejemplos de prueba
console.log(pick({a:1,b:2,c:3}, ['a','c','z'])); // {a:1, c:3}
console.log(pick({x:10,y:20}, ['y']));           // {y:20}
console.log(pick({nombre:"Rafa", edad:20}, ['edad','dni'])); // {edad:20}
