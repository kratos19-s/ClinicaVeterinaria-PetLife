// Botón hamburguesa
const botonMenu = document.querySelector(".nav-menu-toggle");

// Barra de menú
const menu = document.querySelector(".nav-menu");

// Abrir y cerrar el menú
botonMenu.addEventListener("click", function(){
    menu.classList.toggle("active");

    const menuAbierto = menu.classList.contains("active");
    botonMenu.setAttribute("aria-expanded", menuAbierto);
});

// Al volver a escritorio, cerrar el menú hamburguesa
window.addEventListener("resize", function(){
    if(window.innerWidth > 992){
        menu.classList.remove("active");
        botonMenu.setAttribute("aria-expanded", "false");
    }
});

// Botón scroll-up
const botonArriba = document.querySelector(".scroll-up");

// Mostrar u ocultar el botón después de bajar 300px
function mostrarBotonArriba(){
    if(window.scrollY <= 300){
        botonArriba.hidden = true;
    } else {
        botonArriba.hidden = false;
    }
}

// Volver suavemente al inicio
botonArriba.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Detectar el desplazamiento de la página
window.addEventListener("scroll", mostrarBotonArriba);

// Comprobar el estado inicial
mostrarBotonArriba();