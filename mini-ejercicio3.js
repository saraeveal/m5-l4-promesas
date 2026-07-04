// ======================================
// Simula la autenticación de un usuario.
// ======================================
function autenticar(usuario, contrasena) {
    // Retorna una Promesa.
    return new Promise((resolve, reject) => {
        // Simula el tiempo de respuesta del servidor.
        setTimeout(() => {
            // Comprueba si las credenciales son válidas.
            if (usuario === "admin" && contrasena === "1234") {
                // La autenticación fue exitosa.
                resolve({
                    userId: 1,
                    usuario: "admin"
                });
            } else {
                // Si las credenciales son incorrectas, rechaza la Promesa.
                reject(new Error("Usuario o contraseña incorrectos."));
            }
        }, 1500);
    });
}

// ======================================
// Simula la carga del perfil.
// ======================================
function cargarPerfil(userId) {
    // Retorna una Promesa.
    return new Promise((resolve) => {
        // Simula el tiempo de carga del perfil.
        setTimeout(() => {
            resolve({
                nombre: "Jesse",
                email: "admin@email.com",
                rol: "Administrador"
            });
        }, 1400);
    });
}

// ======================================
// Prueba con credenciales correctas.
// ======================================
autenticar("admin", "1234")
    // Si el usuario fue autenticado, carga su perfil.
    .then((usuario) => {
        return cargarPerfil(usuario.userId);
    })
    // Muestra el perfil obtenido.
    .then((perfil) => {
        console.log("Perfil cargado:");
        console.log(perfil);
    })
    // Captura cualquier error de la cadena.
    .catch((error) => {
        console.error(error.message);
    });

// ======================================
// Prueba con credenciales incorrectas.
// ======================================
autenticar("Pedro", "0000")
    .then((usuario) => {
        return cargarPerfil(usuario.userId);
    })
    .then((perfil) => {
        console.log(perfil);
    })
    .catch((error) => {
        console.error(error.message);
    });