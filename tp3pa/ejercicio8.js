//debounce
// debounce(fn, delay)
// - Devuelve una nueva función que "retrasa" la ejecución de fn.
// - Solo se ejecuta fn si pasan "delay" ms sin que vuelva a ser llamada.
// - Sirve para optimizar inputs de búsqueda, resize, scroll, etc.
function debounce(fn, delay) {
  // Guardamos el id del timer
  let timerId;

  // Devolvemos una nueva función "envoltura"
  return function (...args) {
    // Guardamos el contexto (this) actual
    let contexto = this;

    // Si había un timer pendiente, lo cancelamos
    if (timerId) {
      clearTimeout(timerId);
    }

    // Creamos un nuevo timer
    timerId = setTimeout(function () {
      // Ejecutamos fn con el mismo contexto y argumentos
      fn.apply(contexto, args);
    }, delay);
  };
}

// ===== Ejemplo de prueba =====

// Función que queremos ejecutar
function mostrarMensaje(mensaje) {
  console.log("Ejecutado:", mensaje, "a las", new Date().toLocaleTimeString());
}

// Creamos una versión "debounced" de la función
let mostrarConDebounce = debounce(mostrarMensaje, 1000);

// Simulamos varias llamadas rápidas
mostrarConDebounce("Hola 1");
mostrarConDebounce("Hola 2");
mostrarConDebounce("Hola 3");
// Solo se verá "Hola 3" en la consola, 1 segundo después de la última llamada
