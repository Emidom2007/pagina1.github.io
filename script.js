// archivo: script.js

// Esperamos a que cargue toda la página
document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos el formulario
    const form = document.querySelector("form");

    // Cuando el usuario lo envía...
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que se recargue la página

        // Obtenemos los valores de los campos
        const nombre = form.querySelector("input[type='text']").value;
        const correo = form.querySelector("input[type='email']").value;
        const mensaje = form.querySelector("textarea").value;

        // Mostramos un mensaje de confirmación
        alert(`✅ Gracias ${nombre}, recibimos tu mensaje.\nPronto te responderemos a ${correo}.`);

        // Reseteamos el formulario
        form.reset();
    });
});
