// Constante para establecer el formulario de recuperación de contraseña.
const USER_FORM = document.getElementById('userForm');

// Constante tipo objeto para obtener los parámetros disponibles en la URL.
const PARAMS = new URLSearchParams(location.search);
// Método del evento para cuando el documento ha cargado.
document.addEventListener('DOMContentLoaded', async () => {
    // se carga el encabezado y pie de pagina
    loadTemplate();
    // dependiendo de tipo de usuario se carga el titulo de la pagina
    typeUserTittle();
    // alerta que solicita el usuario para enviar un correo con un código re depuración
    sweetAlert(4, 'ingrese su usuario para enviar un código de recuperación');
});

// Método del evento para cuando se envía el formulario de inicio de sesión.
USER_FORM.addEventListener('submit', async (event) => {
    // Se evita recargar la página web después de enviar el formulario.
    event.preventDefault();
    // Constante tipo objeto con los datos del formulario.
    const FORM = FormData(USER_FORM);
    // Petición para iniciar sesión.
    const DATA = fetchData(USER_API, 'userRecovery', FORM);
    // Se comprueba si la respuesta es satisfactoria, de lo contrario se muestra un mensaje con la excepción.
    if (DATA.status) {
        sweetAlert(1, DATA.message, false);
    } else {
        sweetAlert(2, DATA.error, false);
    }
});

// método que comprueba que tipo de usuario esta recuperando la contraseña
const typeUserTittle = () => {
    switch (PARAMS.get('typePass')) {
        case 0:
            MAIN_TITLE.textContent = 'Recuperación de contraseña Administrador';
            break;
        case '0':
            MAIN_TITLE.textContent = 'Recuperación de contraseña Administrador';
            break;
        case 1:
            MAIN_TITLE.textContent = 'Recuperación de contraseña Dupla';
            break;
        case '1':
            MAIN_TITLE.textContent = 'Recuperación de contraseña Dupla';
            break;
        default:
            MAIN_TITLE.textContent = 'Error al obtener el tipo de usuario';
            break;
    }
};