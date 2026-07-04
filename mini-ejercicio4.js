function obtenerClima(ciudad, callback) {
    // Simula el tiempo de respuesta del servicio.
    setTimeout(() => {
        // Comprueba si la ciudad existe.
        if (ciudad === "Santiago" || ciudad === "Valparaíso") {
            // Si existe, envía los datos al callback.
            callback(null, {
                ciudad,
                temperatura: 18
            });
        } else {
            // Si no existe, envía un error.
            callback(new Error("Ciudad no encontrada: " + ciudad));
        }
    }, 400);
}

// ======================================
// Convierte la función con callback
// en una función basada en Promesas.
// ======================================
function obtenerClimaPromesa(ciudad) {
    // Retorna una nueva Promesa.
    return new Promise((resolve, reject) => {
        // Llama a la función original.
        obtenerClima(ciudad, (error, dato) => {
            // Si ocurrió un error, rechaza la Promesa.
            if (error) {
                reject(error);
            } else {
                // Si todo salió bien, resuelve la Promesa.
                resolve(dato);
            }
        });
    });
}

// ======================================
// Primera prueba.
// Consulta Santiago y luego Valparaíso.
// ======================================
obtenerClimaPromesa("Santiago")
    // Cuando termina Santiago, consulta Valparaíso.
    .then((clima) => {
        console.log("Clima de Santiago:");
        console.log(clima);
        // Retorna la siguiente Promesa para mantener la cadena.
        return obtenerClimaPromesa("Valparaíso");
    })
    // Muestra el clima de Valparaíso.
    .then((clima) => {
        console.log("Clima de Valparaíso:");
        console.log(clima);
    })
    // Captura cualquier error ocurrido en la cadena.
    .catch((error) => {
        console.error(error.message);
    });

// ======================================
// Segunda prueba.
// Consulta una ciudad inexistente.
// ======================================
obtenerClimaPromesa("Coquimbo")
    .then((clima) => {
        console.log(clima);
    })
    .catch((error) => {
        console.error(error.message);
    });