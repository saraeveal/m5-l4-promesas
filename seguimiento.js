// ======================================
// Clase que administra el seguimiento
// de los pedidos.
// ======================================
class SeguimientoPedidos {
    // Guarda el estado de cada pedido.
    #pedidos = new Map();
    // Cuenta cuántas consultas se han realizado.
    #totalConsultas = 0;
    // Cuenta las veces que realmente se consultó al servidor.
    #consultasAlServidor = 0;
    // Cuenta las veces que un pedido ya estaba entregado
    // y se respondió inmediatamente.
    #entregasConfirmadas = 0;
    // Cantidad de consultas al servidor que terminaron correctamente.
    #consultasExitosas = 0;
    #cancelados = new Set();
    // ----------------------------------
    // Consulta el estado de un pedido.
    // ----------------------------------
    consultarEstado(pedidoId) {
        // Aumenta el contador de consultas.
        this.#totalConsultas++;
        // Retorna una Promesa.
        return new Promise((resolve, reject) => {
            // Busca el estado actual del pedido.
            const estadoActual = this.#pedidos.get(pedidoId);
            // Si ya fue entregado, responde inmediatamente.
            if (estadoActual === "entregado") {
                // Se respondió usando la información
                // guardada en memoria.
                this.#entregasConfirmadas++;
                resolve("entregado");
                return;
            }
            // Se realizará una consulta real al servidor.
            this.#consultasAlServidor++;
            // Simula una consulta al servidor entre
            // 500 y 1000 milisegundos.
            setTimeout(() => {
                //  verificar si fue cancelado
                if (this.#cancelados.has(pedidoId)) {
                    resolve("cancelado"); // opcional
                    return; // corta la ejecución completa
                }
                // Hay un 20% de probabilidad de que
                // el servidor falle.
                if (Math.random() < 0.2) {
                    reject(new Error("El servidor no respondió."));
                    return;
                }
                // aquí fue una consulta exitosa al servidor
                this.#consultasExitosas++;

                let nuevoEstado;
                // Calcula el siguiente estado del pedido.
                if (!estadoActual) {
                    nuevoEstado = "preparando";
                } else if (estadoActual === "preparando") {
                    nuevoEstado = "en camino";
                } else {
                    nuevoEstado = "entregado";
                }
                // Guarda el nuevo estado.
                this.#pedidos.set(pedidoId, nuevoEstado);
                // Devuelve el nuevo estado.
                resolve(nuevoEstado);
            }, Math.random() * 500 + 500);
        });
    }
    // ----------------------------------
    // Intenta consultar el estado del pedido.
    // Si falla, vuelve a intentarlo hasta
    // agotar los intentos.
    // ----------------------------------
    consultarConReintentos(pedidoId, intentosRestantes = 3) {
        // Llama al método que consulta el estado.
        return this.consultarEstado(pedidoId)
            // Si la consulta fue exitosa,
            // devuelve el estado obtenido.
            .then((estado) => {
                return estado;
            })
            // Si ocurrió un error...
            .catch((error) => {
                // Si todavía quedan intentos,
                // vuelve a llamarse a sí misma.
                if (intentosRestantes > 1) {
                    console.log(
                        `Reintentando... Intentos restantes: ${intentosRestantes - 1}`
                    );
                    return this.consultarConReintentos(
                        pedidoId,
                        intentosRestantes - 1
                    );
                }
                // Si ya no quedan intentos,
                // lanza un error definitivo.
                throw new Error(
                    "No fue posible consultar el pedido después de 3 intentos."
                );
            });
    }
    // ----------------------------------
    // Elimina un pedido del seguimiento.
    // ----------------------------------
    cancelarSeguimiento(pedidoId) {
        // Borra el pedido del Map.
        this.#cancelados.add(pedidoId);
        this.#pedidos.delete(pedidoId);
    }
    // ----------------------------------
    // Devuelve estadísticas del sistema.
    // ----------------------------------
    get estadisticas() {
        return {
            totalConsultas: this.#totalConsultas,
            entregasConfirmadas: this.#entregasConfirmadas,
            consultasAlServidor: this.#consultasAlServidor,
            tasaExito:
                this.#consultasAlServidor === 0
                    ? "0%"
                    : (
                        (this.#consultasExitosas /
                        this.#consultasAlServidor) * 100
                    ).toFixed(1) + "%"
        };
    }
}

const sp = new SeguimientoPedidos();

sp.consultarConReintentos("PED-101")

    .then((estado) => {

        console.log("1° consulta:", estado);

        return sp.consultarConReintentos("PED-101");

    })

    .then((estado) => {

        console.log("2° consulta:", estado);

        return sp.consultarConReintentos("PED-101");

    })

    .then((estado) => {

        console.log("3° consulta:", estado);

        // Ahora sí el pedido ya quedó entregado.
        return sp.consultarConReintentos("PED-101");

    })

    .then((estado) => {

        console.log("4° consulta:", estado);

    })

    .catch((error) => {

        console.error(error.message);

    })

    .then(() => {

    // Elimina el pedido del seguimiento.
    sp.cancelarSeguimiento("PED-101");

    console.log("Seguimiento cancelado.");

    // Al volver a consultar, el pedido se tratará como nuevo.
    return sp.consultarConReintentos("PED-101");

    })

    .then((estado) => {

        console.log("Después de cancelar:", estado);

    })
    .then(() => {

    console.log("Estadísticas finales:");
    console.table(sp.estadisticas);

    })