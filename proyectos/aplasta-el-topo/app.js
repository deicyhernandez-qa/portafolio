let agujeros = document.querySelectorAll(".agujero");
let textoPuntos = document.querySelector("#puntos");
let textoTiempo = document.querySelector("#tiempo");
let mensaje = document.querySelector("#mensaje");

let puntos = 0;
let tiempo = 30;
let jugando = false;
let relojTopos;
let relojTiempo;

//Esconde todos los topos y muestra uno al azar
function  sacarTopo(){
    agujeros.forEach(function (agujero){
        agujero.classList.remove("arriba")
    });
    const azar = Math.floor(Math.random() * agujeros.length);
    agujeros[azar].classList.add("arriba");  
}

//+1 flotante
function masUno(agujero) {
    const texto = document.createElement("div");
    texto.className = "mas-uno";
    texto.textContent = "+1";
    agujero.appendChild(texto);
    setTimeout (function(){
        texto.remove();
    }, 700);
}

//Tiempo y lógica de la partida
function tic() {
    tiempo = tiempo -1;
    textoTiempo.textContent = tiempo;
    if (tiempo === 0){
        clearInterval(relojTopos);
        clearInterval(relojTiempo);
        jugando = false;
        agujeros.forEach(function (agujero){
            agujero.classList.remove("arriba");
            
        })
        mensaje.textContent = "¡Fin! Has aplastado " + puntos + " topo" + (puntos === 1 ? "" : "s"); 
    }
}

//Función para sumar puntos
agujeros.forEach(function (agujero){
    agujero.addEventListener("pointerdown", function(){
        if(jugando && agujero.classList.contains("arriba")) {
            puntos += 1;
            textoPuntos.textContent = puntos;
            // Corrección QA: antes se usaba agujero.textContent = "💥", que borraba
            // el topo interno y ese agujero no volvía a mostrar topos.
            const boom = document.createElement("span");
            boom.className = "boom";
            boom.textContent = "💥";
            agujero.appendChild(boom);
            setTimeout(function () { boom.remove(); }, 300);
            agujero.classList.remove("arriba");
            agujero.classList.add("golpe");
            
            setTimeout(function() {
                agujero.classList.remove("golpe");
            } , 300); 
            masUno(agujero);
            }

        });
        });


//Botón para empezar
document.querySelector("#empezar").addEventListener("click", function(){

    clearInterval(relojTopos);
    clearInterval(relojTiempo);
    puntos = 0;
    tiempo = 30;
    jugando = true;
    textoPuntos.textContent = puntos;
    textoTiempo.textContent = tiempo; 
    mensaje.textContent = "¡Dale!";
    relojTopos = setInterval(sacarTopo, 800);
    relojTiempo = setInterval(tic, 1000);
    
    }); 