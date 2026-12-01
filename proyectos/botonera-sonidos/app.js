let tambor = new Audio("./fx/tambor.mp3");
let campana = new Audio("./fx/campana.mp3");
let laser = new Audio("./fx/laser.mp3");
let moneda = new Audio("./fx/moneda.mp3");

function tocar(sonido) {
    sonido.currentTime = 0;
    sonido.play();
}

document.querySelector("#tambor").addEventListener("pointerdown", function (){
    tocar(tambor);
});

document.querySelector("#campana").addEventListener("pointerdown", function (){
    tocar(campana);
});

document.querySelector("#laser").addEventListener("pointerdown", function (){
    tocar(laser);
});

document.querySelector("#moneda").addEventListener("pointerdown", function (){
    tocar(moneda);
});

document.addEventListener("keydown", function (evento){
    if (evento.repeat) return; // evita repetir el sonido al mantener la tecla 
    const tecla = evento.key.toLowerCase();

    if (tecla=== "a") {
        tocar(tambor);
    } else if (tecla ==="s"){
        tocar(campana); 
    } else if (tecla ==="d"){
        tocar(laser); 
    } else if (tecla ==="f"){
        tocar(moneda); 
    }
})