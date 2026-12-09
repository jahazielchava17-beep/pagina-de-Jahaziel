let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let intentosRestantes = 5;
let record = Number(localStorage.getItem("record")) || 0;

document.getElementById("record").textContent = record;
let puntos = intentosRestantes * 100;

if (puntos > record) {
    record = puntos;
    localStorage.setItem("record", record);
    document.getElementById("record").textContent = record;
}

function comprobarNumero() {
    const entrada = document.getElementById("numero");
    const mensaje = document.getElementById("mensaje");
    const numero = Number(entrada.value);

    if (entrada.value === "" || numero < 1 || numero > 20) {
        mensaje.textContent = "Ingresá un número del 1 al 20.";
        return;
    }

    if (intentosRestantes <= 0) return;

    if (numero === numeroSecreto) {
        document.getElementById("puntos").textContent = intentosRestantes * 100;
        mensaje.textContent = "¡Correcto! ¡Adivinaste el número! 🎉";
        terminarJuego();
        return;
    }

    intentosRestantes--;

    if (intentosRestantes === 0) {
        mensaje.textContent = "¡Se acabaron los intentos! Era el " + numeroSecreto + ".";
        terminarJuego();
    } else if (numero < numeroSecreto) {
        mensaje.textContent = "El número secreto es mayor. ¡Probá otra vez!";
    } else {
        mensaje.textContent = "El número secreto es menor. ¡Probá otra vez!";
    }

    document.getElementById("intentos").textContent = intentosRestantes;
    entrada.value = "";
}

function terminarJuego() {
    document.getElementById("numero").disabled = true;
    document.querySelector(".juego button").disabled = true;
    document.getElementById("reiniciar").style.display = "block";
}

function reiniciarJuego() {
    numeroSecreto = Math.floor(Math.random() * 20) + 1;
    intentosRestantes = 5;
    document.getElementById("puntos").textContent = 0;

    document.getElementById("intentos").textContent = 5;
    document.getElementById("numero").value = "";
    document.getElementById("numero").disabled = false;
    document.querySelector(".juego button").disabled = false;
    document.getElementById("mensaje").textContent = "";
    document.getElementById("reiniciar").style.display = "none";
}