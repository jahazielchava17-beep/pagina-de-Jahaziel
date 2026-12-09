const preguntas = [
    {
        pregunta: "¿Qué lenguaje se utiliza para estructurar páginas web?",
        opciones: ["CSS", "HTML", "Python", "Java"],
        correcta: 1
    },
    {
        pregunta: "¿Qué lenguaje se utiliza para dar estilo a una página web?",
        opciones: ["Python", "HTML", "CSS", "C++"],
        correcta: 2
    },
    {
        pregunta: "¿Qué lenguaje permite agregar interactividad a una página web?",
        opciones: ["JavaScript", "CSS", "HTML", "SQL"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estos es un lenguaje de programación?",
        opciones: ["HTML", "CSS", "Python", "Ninguno"],
        correcta: 2
    },
    {
        pregunta: "¿Qué significa CSS?",
        opciones: [
            "Computer Style System",
            "Cascading Style Sheets",
            "Creative Style Software",
            "Code System Structure"
        ],
        correcta: 1
    }
];

let preguntaActual = 0;
let puntuacion = 0;

function iniciarQuiz() {
    preguntaActual = 0;
    puntuacion = 0;

    document.getElementById("resultado").textContent = "";
    document.getElementById("reiniciar").style.display = "none";
    document.getElementById("contenido").style.display = "block";

    mostrarPregunta();
}

function mostrarPregunta() {
    const pregunta = preguntas[preguntaActual];

    document.getElementById("pregunta").textContent = pregunta.pregunta;
    document.getElementById("progreso").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    const opciones = document.getElementById("opciones");
    opciones.innerHTML = "";

    pregunta.opciones.forEach((opcion, indice) => {
        const boton = document.createElement("button");

        boton.textContent = opcion;
        boton.onclick = () => comprobarRespuesta(indice);

        opciones.appendChild(boton);
    });
}

    function comprobarRespuesta(indice) {
    const pregunta = preguntas[preguntaActual];
    const botones = document.querySelectorAll("#opciones button");

    botones.forEach((boton, i) => {
        boton.disabled = true;

        if (i === pregunta.correcta) {
            boton.style.background = "#16a34a";
            boton.style.borderColor = "#22c55e";
        } else {
            boton.style.background = "#dc2626";
            boton.style.borderColor = "#ef4444";
        }
    });

    if (indice === pregunta.correcta) {
        puntuacion++;
    }

    setTimeout(() => {
        preguntaActual++;

        if (preguntaActual < preguntas.length) {
            mostrarPregunta();
        } else {
            terminarQuiz();
        }
    }, 1000);
}


function terminarQuiz() {
    document.getElementById("contenido").style.display = "none";

    document.getElementById("resultado").textContent =
        `¡Terminaste! Tu puntuación es ${puntuacion} de ${preguntas.length}.`;

    document.getElementById("reiniciar").style.display = "block";
}

iniciarQuiz();