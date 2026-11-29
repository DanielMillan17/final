const  boton = document.getElementById("boton-tema");/* Obtiene el boton con el id="boton-tema" desde el archivo HTML */
boton.addEventListener("click", () => {/* Registra un evento al hacer click en el boton */
    document.body.classList.toggle("oscuro");/* Alterna la clase "oscuro" en el body para cambiar entre el tema por defecto de l pagina y el modo oscuro */
});