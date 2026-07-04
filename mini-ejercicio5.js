// ======================================
// Simula la carga de usuarios.
// ======================================
function getUsuarios() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Usuarios cargados");
        }, 800);
    });
}

// ======================================
// Simula la carga de productos.
// ======================================
function getProductos() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Productos cargados");
        }, 600);
    });
}

// ======================================
// Simula la carga de ventas.
// Tiene un 30% de probabilidad de fallar.
// ======================================
function getVentas() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Si el número aleatorio es menor que 0.3,
            // la Promesa se rechaza.
            if (Math.random() < 0.3) {
                reject(new Error("Error al cargar las ventas."));
            } else {
                resolve("Ventas cargadas");
            }
        }, 700);
    });
}

// ======================================
// Promise.all()
// Espera que TODAS las Promesas terminen.
// Si una falla, toda la operación falla.
// ======================================
Promise.all([
    getUsuarios(),
    getProductos(),
    getVentas()
])
.then((resultados) => {
    console.log("------Promise.all------");
    console.log("Las tres Promesas terminaron correctamente");
    console.log(resultados);
})
.catch((error) => {
    console.log("------Promise.all------");
    console.log("Al menos una Promesa falló");
    console.error(error.message);
});

// ======================================
// Promise.race()
// Devuelve la primera Promesa que termine,
// ya sea con éxito o con error.
// ======================================
Promise.race([
    getUsuarios(),
    getProductos(),
    getVentas()
])
.then((resultado) => {
    console.log("------Promise.race------");
    console.log("La primera Promesa en responder fue: ");
    console.log(resultado);
})
.catch((error) => {
    console.error(error.message);
});

// ======================================
// Promise.allSettled()
// Espera que todas las Promesas terminen,
// sin importar si tuvieron éxito o fallaron.
// ======================================
Promise.allSettled([
    getUsuarios(),
    getProductos(),
    getVentas()
])
.then((resultados) => {
    console.log("------Promise.allSettled------");
    console.log("Resultado individual de cada Promesa:");
    // Recorre el resultado de cada Promesa.
    resultados.forEach((resultado, indice) => {
        console.log(`Promesa ${indice + 1}: ${resultado.status}`);
        // Si la Promesa fue exitosa, muestra el valor.
        if (resultado.status === "fulfilled") {
            console.log(resultado.value);
        } else {
            // Si falló, muestra el mensaje del error.
            console.log(resultado.reason.message);
        }
    });
});