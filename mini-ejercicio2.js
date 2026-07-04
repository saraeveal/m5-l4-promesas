// ===============================
// Función para preparar un plato.
// ===============================
function prepararPlato(nombre, callback) {
    // Informa que comenzó la preparación.
    console.log(`Preparando ${nombre}...`);
    // Simula el tiempo que demora la cocina.
    setTimeout(() => {
        console.log(`${nombre} está listo.`);
        // Llama al callback enviando el nombre del plato.
        callback(nombre);
    }, 1000);

}

// ===============================
// Función para servir el plato.
// ===============================
function servirPedido(plato, callback) {
    // Informa que el plato se está sirviendo.
    console.log(`Sirviendo ${plato}...`);
    // Simula el tiempo que tarda el mesero.
    setTimeout(() => {
        console.log(`${plato} fue servido.`);
        // Continúa con el siguiente paso.
        callback(plato);
    }, 800);

}

// ===============================
// Función para cobrar el pedido.
// ===============================
function cobrarPedido(plato, callback) {
    // Informa que se está realizando el cobro.
    console.log(`Cobrando ${plato}...`);
    // Simula el tiempo que tarda el cobro.
    setTimeout(() => {
        console.log(`Pedido ${plato} cobrado correctamente.`);
        // Finaliza el proceso llamando al callback.
        callback();
    }, 500);

}

// ===============================
// Inicio del proceso.
// Cada función espera que termine
// la anterior antes de ejecutarse.
// Este código es un ejemplo de
// "Callback Hell" debido a los
// callbacks anidados.
// ===============================
prepararPlato("Pizza", (plato) => {
    servirPedido(plato, (plato) => {
        cobrarPedido(plato, () => {
            console.log("Proceso finalizado.");
        });
    });
});