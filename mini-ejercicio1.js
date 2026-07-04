// Array con los colores del semáforo.
// Se mostrarán en el orden en que aparecen.
const colores = ["rojo", "amarillo", "verde"];

// Función que cambia los colores del semáforo usando callbacks.
function cambiarSemaforo(colores, callback) {

    // Espera 1 segundo antes de mostrar el color rojo.
    setTimeout(() => {

        console.log(colores[0]);

        // Espera otro segundo para cambiar al color amarillo.
        setTimeout(() => {

            console.log(colores[1]);

            // Espera otro segundo para cambiar al color verde.
            setTimeout(() => {

                console.log(colores[2]);

                // Cuando termina el ciclo, ejecuta el callback.
                callback();

            }, 1000);

        }, 1000);

    }, 1000);

}

// Ejecutamos la función.
// Cuando el semáforo termina, se imprime el mensaje final.
cambiarSemaforo(colores, () => {

    console.log("Ciclo completo");

});