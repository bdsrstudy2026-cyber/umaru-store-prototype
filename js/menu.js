// Menú desplegable para pantallas pequeñas
var boton = document.querySelector('.menu-boton');
var menu = document.getElementById('menu-principal');

function cerrarMenu() {
    menu.classList.remove('abierto');
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú');
}

if (boton && menu) {
    boton.addEventListener('click', function () {
        var abierto = menu.classList.toggle('abierto');
        boton.setAttribute('aria-expanded', abierto);
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    // Al elegir una opción el menú se cierra (útil en el home con enlaces #)
    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            cerrarMenu();
        }
    });

    // Con la tecla Escape también se cierra
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            cerrarMenu();
        }
    });
}
