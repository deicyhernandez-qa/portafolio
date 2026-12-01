const mlPorVaso = 250;
const objetivo = 8;
let vasos = 0;

const textVasos = document.querySelector("#vasos");
const textMl = document.querySelector("#mililitros");
const textFaltan = document.querySelector("#faltan");
const barra = document.querySelector("#barra");
const progreso = document.querySelector(".progreso");

function actualizarInterfaz() {
    textVasos.textContent = `${vasos} vaso${vasos === 1 ? "" : "s"}`;
    textMl.textContent = `${vasos * mlPorVaso} ml bebidos hoy`;

    // Mejora: barra de progreso hacia el objetivo diario.
    barra.style.width = Math.min(vasos / objetivo, 1) * 100 + "%";
    progreso.setAttribute("aria-valuenow", Math.min(vasos, objetivo));

    const faltantes = objetivo - vasos;

    if (faltantes > 0) {
        textFaltan.textContent = `Te faltan ${faltantes} vaso${faltantes === 1 ? "" : "s"}`;
    } else if (faltantes === 0) {
        textFaltan.textContent = "¡Objetivo cumplido! 💧";
    } else {
        textFaltan.textContent = "Ya has excedido el objetivo";
    }
}

document.querySelector("#beber").addEventListener("click", () => {
    vasos += 1;
    actualizarInterfaz();
});

document.querySelector("#quitar").addEventListener("click", () => {
    if (vasos > 0) {
        vasos -= 1;
    }
    actualizarInterfaz();
});

document.querySelector("#reset").addEventListener("click", () => {
    vasos = 0;
    actualizarInterfaz();
});

actualizarInterfaz();