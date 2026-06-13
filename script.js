let puntos = {
    nos: 0,
    ellos: 0
};

// Límite máximo del truco
const MAX_PUNTOS = 30;

function cambiarPuntos(equipo, valor) {
    let nuevoPuntaje = puntos[equipo] + valor;
    
    // Evitar que baje de 0 o pase de 30
    if (nuevoPuntaje >= 0 && nuevoPuntaje <= MAX_PUNTOS) {
        puntos[equipo] = nuevoPuntaje;
        actualizarTablero();
    }

    // Avisar si alguien gana
    if (nuevoPuntaje === MAX_PUNTOS) {
        setTimeout(() => alert("¡Ganó el equipo " + equipo.toUpperCase() + "!"), 200);
    }
}

function actualizarTablero() {
    ['nos', 'ellos'].forEach(equipo => {
        const divMalas = document.getElementById(`${equipo}-malas`);
        const divBuenas = document.getElementById(`${equipo}-buenas`);
        
        divMalas.innerHTML = "";
        divBuenas.innerHTML = "";

        let p = puntos[equipo];

        // Calcular puntos para las Malas (máximo 15)
        let puntosMalas = Math.min(p, 15);
        dibujarFosforos(puntosMalas, divMalas);

        // Calcular puntos para las Buenas (lo que sobra después de 15)
        let puntosBuenas = Math.max(0, p - 15);
        if (puntosBuenas > 0) {
            dibujarFosforos(puntosBuenas, divBuenas);
        }
    });
}

function dibujarFosforos(cantidadPuntos, contenedor) {
    let cuadradosEnteros = Math.floor(cantidadPuntos / 5);
    let fosforosSueltos = cantidadPuntos % 5;

    // Dibujar los cuadrados de 5 puntos completos
    for (let i = 0; i < cuadradosEnteros; i++) {
        contenedor.innerHTML += generarCuadradoHTML(5);
    }

    // Dibujar los fósforos restantes
    if (fosforosSueltos > 0) {
        contenedor.innerHTML += generarCuadradoHTML(fosforosSueltos);
    }
}

function generarCuadradoHTML(cantidadFosforos) {
    let html = '<div class="cuadrado">';
    for (let i = 1; i <= cantidadFosforos; i++) {
        html += `<div class="fosforo p-${i}"></div>`;
    }
    html += '</div>';
    return html;
}

function resetearPartido() {
    if (confirm("¿Estás seguro que querés arrancar un partido nuevo de cero?")) {
        puntos.nos = 0;
        puntos.ellos = 0;
        actualizarTablero();
    }
}

function toggleModal() {
    const modal = document.getElementById("modal-valores");
    if (modal.style.display === "block") {
        modal.style.display = "none";
    } else {
        modal.style.display = "block";
    }
}

// Dibujar el tablero vacío al cargar la página
actualizarTablero();