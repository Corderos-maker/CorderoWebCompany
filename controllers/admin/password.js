// Constante para establecer el formulario de recuperación de contraseña.
const USER_FORM = document.getElementById('userForm');

// Constante tipo objeto para obtener los parámetros disponibles en la URL.
const PARAMS = new URLSearchParams(location.search);
// Método del evento para cuando el documento ha cargado.
document.addEventListener('DOMContentLoaded', async () => {
    // se carga el encabezado y pie de pagina
    loadTemplate();
    MAIN_TITLE.textContent = 'Recuperación de contraseña Administrador';
    // alerta que solicita el usuario para enviar un correo con un código re depuración
    sweetAlert(4, 'ingrese su usuario para enviar un código de recuperación');
});

// Método del evento para cuando se envía el formulario de inicio de sesión.
USER_FORM.addEventListener('submit', async (event) => {
    // Se evita recargar la página web después de enviar el formulario.
    event.preventDefault();
    // Constante tipo objeto con los datos del formulario.
    const FORM = new FormData(USER_FORM);
    // Petición para iniciar sesión.
    const DATA = await fetchData(USER_API, 'userRecovery', FORM);
    // Se comprueba si la respuesta es satisfactoria, de lo contrario se muestra un mensaje con la excepción.
    if (DATA.status) {
        sweetAlert(1, DATA.message, false);
    } else {
        sweetAlert(4, DATA.error, false);
    }
});

// método para actualizar el contenido de el formulario para el ingreso del código de recuperación
USER_FORM