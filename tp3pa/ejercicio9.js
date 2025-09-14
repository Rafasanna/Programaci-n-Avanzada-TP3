// Asincronismo: withTimeout + allSettledLite
// - Devuelve una promesa que se resuelve/rechaza como la original,
//   salvo que si pasan "ms" milisegundos primero, rechaza con Error('Timeout').
// - Implementación simple usando Promise.race.


function withTimeout(promise, ms) {
  // Promesa que rechaza luego de ms milisegundos
  const timeoutPromise = new Promise(function (_, reject) {
    const id = setTimeout(function () {
      reject(new Error("Timeout"));
    }, ms);
    // Nota: no necesitamos clearTimeout aca porque si gana el timeout,
    // ya rechazamos; si gana la original, la carrera termina y GC limpia.
  });

  // Competimos la original con el timeout
  return Promise.race([promise, timeoutPromise]);
}

//  B) allSettledLite(promises) 
// - Recibe un array de promesas y devuelve una NUEVA promesa que
//   se resuelve con un array de resultados "settled":
//   { status:'fulfilled', value } o { status:'rejected', reason }.
// - No usa Promise.allSettled; en su lugar mapea cada promesa a una
//   que siempre "cumple" con el objeto de resultado, y luego usa Promise.all.
function allSettledLite(promises) {
  // Transformamos cada promesa para que NUNCA rechace:
  // - Si cumple: devolvemos { status: 'fulfilled', value: ... }
  // - Si rechaza: devolvemos { status: 'rejected', reason: ... }
  const envueltas = promises.map(function (p) {
    return Promise.resolve(p)
      .then(function (valor) {
        return { status: "fulfilled", value: valor };
      })
      .catch(function (err) {
        return { status: "rejected", reason: err };
      });
  });

  // Esperamos a que TODAS las transformadas terminen
  return Promise.all(envueltas);
}

// ================== PRUEBAS RÁPIDAS ==================

// Helpers para simular promesas
function okDespues(ms, valor) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(valor);
    }, ms);
  });
}

function fallaDespues(ms, mensaje) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(mensaje));
    }, ms);
  });
}

// ---- Prueba withTimeout ----
withTimeout(okDespues(300, "listo en 300ms"), 1000)
  .then(function (v) {
    console.log("withTimeout (OK):", v);
  })
  .catch(function (e) {
    console.log("withTimeout (ERR):", e.message);
  });

withTimeout(okDespues(1500, "tarde"), 500)
  .then(function (v) {
    console.log("withTimeout (OK 2):", v);
  })
  .catch(function (e) {
    console.log("withTimeout (ERR 2):", e.message); // "Timeout"
  });

// ---- Prueba allSettledLite ----
allSettledLite([
  okDespues(200, "A"),
  fallaDespues(100, "B falló"),
  okDespues(50, "C"),
]).then(function (resultados) {
  console.log("allSettledLite:", resultados);
  
});
