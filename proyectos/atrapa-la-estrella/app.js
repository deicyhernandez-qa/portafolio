let lienzo = document.querySelector("#lienzo");
let estrella = document.querySelector("#estrella");
let textoPuntos = document.querySelector("#puntos");
// Corrección QA: textoFallos se usaba sin declararse (ReferenceError al fallar).
let textoFallos = document.querySelector("#fallos");
let mensaje = document.querySelector("#mensaje");
let botonReiniciar = document.querySelector("#reiniciar");

let puntos = 0;
let fallos = 0;
let meta = 10;
let jugando = true;
let reloj;

function saltar () {
    const x = Math.floor(Math.random() * (lienzo.clientWidth -60));
    const y = Math.floor(Math.random() * (lienzo.clientHeight -60));
    estrella.style.left = x + "px";
    estrella.style.top = y + "px";
}

estrella.addEventListener("pointerdown", function (evento) {
    evento.stopPropagation();
    if (!jugando) return;
    puntos = puntos + 1;
    textoPuntos.textContent = puntos;
    saltar();
    if (puntos === meta) {
        // Corrección QA: el mensaje final concatenaba el número sin texto ("Has ganado3").
        mensaje.textContent = "¡Has ganado! Fallos: " + fallos;
        jugando = false;
        clearInterval(reloj);
        botonReiniciar.hidden = false;
    }
});

lienzo.addEventListener("pointerdown", function(){
    if (!jugando) return; // Corrección QA: ya no cuenta fallos tras ganar.
    fallos = fallos +1;
    textoFallos.textContent = fallos;
});

function empezar () {
    puntos = 0;
    fallos = 0;
    jugando = true;
    textoPuntos.textContent = puntos;
    textoFallos.textContent = fallos;
    mensaje.textContent = "Toca la estrella antes de que se escape";
    botonReiniciar.hidden = true;
    clearInterval(reloj);
    reloj = setInterval(saltar, 1000);
    saltar();
}

// Mejora: botón para jugar otra vez sin recargar la página.
botonReiniciar.addEventListener("click", empezar);

empezar();
