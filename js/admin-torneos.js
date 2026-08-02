console.log("html torneos vinculado")

// TOMAR VALORES QUE SE VAN A UTILIZAR
const nombreTorneoIngresado = document.getElementById("nombreTorneo");
const fechaInicioTorneoIngresado = document.getElementById("fechaInicioTorneo");
const fechaFinTorneoIngresado = document.getElementById("fechaFinTorneo");
const botonCrearTorneo = document.getElementById("btnCrearTorneo");
const cuerpoTablaTorneos = document.getElementById("cuerpoTablaTorneos");

botonCrearTorneo.addEventListener("click", crearTorneo)

// ARRAYS

const torneosGuardados = []

// FUNCIONES


function crearTorneo() {
    const nombreTorneo = nombreTorneoIngresado.value;
    const fechaInicioTorneo = fechaInicioTorneoIngresado.value;
    const fechaFinTorneo = fechaFinTorneoIngresado.value;
    if (!validarTorneo(nombreTorneo, fechaInicioTorneo, fechaFinTorneo)) {
        return;
    }
    const torneoNuevo = {
        nombre: nombreTorneo,
        fechaInicio: fechaInicioTorneo,
        fechaFin: fechaFinTorneo,
        estado: calcularEstado(fechaFinTorneo),
    };
    torneosGuardados.push(torneoNuevo);
    mostrarTorneos();
    // console.log(torneoNuevo);
    // console.log(torneosGuardados);
    nombreTorneoIngresado.value = "";
    fechaInicioTorneoIngresado.value = "";
    fechaFinTorneoIngresado.value = "";


}

function validarTorneo(nombre, fechaInicio, fechaFin) {

    if (nombre === "" || fechaInicio === "" || fechaFin === "") {
        alert("Todos los campos son obligatorios");
        return false;
    }

    return true;
}

// FUNCION MOSTRAR TORNEO EN LA TABLA

function mostrarTorneos() {
    cuerpoTablaTorneos.innerHTML = "";
    torneosGuardados.forEach(function (torneo) {
        console.log(torneo);
        const fila = document.createElement("tr");
        console.log(fila);
        const celdaNombre = document.createElement("td");
        celdaNombre.textContent = torneo.nombre;
        const celdaFechaInicio = document.createElement("td");
        celdaFechaInicio.textContent = torneo.fechaInicio;
        const celdaFechaFin = document.createElement("td");
        celdaFechaFin.textContent = torneo.fechaFin;
        const celdaEstado = document.createElement("td");
        celdaEstado.textContent = torneo.estado;
        const celdaAcciones = document.createElement("td");

        fila.appendChild(celdaNombre);
        fila.appendChild(celdaFechaInicio);
        fila.appendChild(celdaFechaFin);
        fila.appendChild(celdaEstado);

        cuerpoTablaTorneos.appendChild(fila);
    });
}

// FUNCION CALCULAR ESTADO DE UN TORNEO

function calcularEstado(fechaFin) {
    const fechaActual = new Date();
    const fechaFinal = new Date(fechaFin);
    console.log(fechaActual);

    if (fechaFinal >= fechaActual) {
        return "Activo";
    } else {
        return "Finalizado";

    }

}
