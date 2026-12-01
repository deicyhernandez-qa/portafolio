let carta = document.querySelector("#carta");

function girar() {
    const girada = carta.classList.toggle("girada");
    carta.setAttribute("aria-pressed", girada);
}

carta.addEventListener("pointerdown", girar);

// Mejora de accesibilidad: también se puede girar con Enter o Espacio.
carta.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        girar();
    }
});
