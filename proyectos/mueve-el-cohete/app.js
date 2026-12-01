let cohete = document.querySelector("#cohete");
let lienzo = document.querySelector("#lienzo");
let x = 20;
let y = 20; 
let paso = 20;

function dibujar () {
    cohete.style.left = x + "px";
    cohete.style.top = y + "px";
}

function mover (direccion) {
    if (direccion === "ArrowRight") {
    x = x + paso;
    } else if (direccion === "ArrowLeft"){
    x = x - paso;
    } else if (direccion === "ArrowDown"){
    y = y + paso;
    } else if (direccion === "ArrowUp"){
    y = y - paso;
    }

    // Límites: el cohete no puede salirse del lienzo
    let maxX = lienzo.clientWidth - cohete.offsetWidth;
    let maxY = lienzo.clientHeight - cohete.offsetHeight;

    if (x < 0) {
        x = 0;
    } else if (x > maxX) {
        x = maxX;
    }

    if (y < 0) {
        y = 0;
    } else if (y > maxY) {
        y = maxY;
    }

    dibujar ();
}

document.addEventListener ("keydown", function (evento) {
    // Corrección QA: las flechas también desplazaban la página.
    if (evento.key.startsWith("Arrow")) {
        evento.preventDefault();
        mover (evento.key);
    }
});

document.querySelector("#derecha").addEventListener("pointerdown", function (){
    mover("ArrowRight");});

document.querySelector("#izquierda").addEventListener("pointerdown", function (){
    mover("ArrowLeft");});

document.querySelector("#abajo").addEventListener("pointerdown", function (){
    mover("ArrowDown");});

document.querySelector("#arriba").addEventListener("pointerdown", function (){
    mover("ArrowUp");});
