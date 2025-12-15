const flashcards = [
    {
        question: "¿Qué es JavaScript?",
        answer: "Es un lenguaje de programación interpretado que permite añadir interactividad, lógica y dinamismo a las páginas web."
    },
    {
        question: "¿Qué es una función en JavaScript?",
        answer: "Es un bloque de código reutilizable que ejecuta una tarea específica cuando es invocado."
    },
    {
        question: "¿Qué es el DOM?",
        answer: "Es la representación estructurada del documento HTML que JavaScript puede modificar en tiempo real."
    },
    {
        question: "¿Qué es JSON?",
        answer: "Es un formato ligero de intercambio de datos basado en texto, utilizado para enviar información entre cliente y servidor."
    },
    {
        question: "¿Qué es una variable?",
        answer: "Es un contenedor que permite almacenar y manipular datos dentro de un programa."
    },
    {
        question: "¿Qué es un array?",
        answer: "Es una estructura que permite almacenar múltiples valores en una sola variable, organizados por índices."
    },
    {
        question: "¿Qué es un objeto en JavaScript?",
        answer: "Es una colección de pares clave–valor que representan propiedades y comportamientos de un elemento."
    },
    {
        question: "¿Qué es un evento?",
        answer: "Es una acción que ocurre en la página (como clics, teclas o scroll) y puede ser detectada con JavaScript."
    },
    {
        question: "¿Qué es una condición (if/else)?",
        answer: "Es una estructura que permite ejecutar diferentes bloques de código dependiendo de si una expresión es verdadera o falsa."
    },
    {
        question: "¿Qué es un bucle?",
        answer: "Es una instrucción que repite un bloque de código mientras se cumpla una condición."
    },
    {
        question: "¿Qué es una API?",
        answer: "Es un conjunto de reglas que permite a diferentes aplicaciones comunicarse e intercambiar datos."
    }
];

// Obtiene el contenedor principal de la tarjeta (la que tiene la perspectiva 3D)
const card = document.querySelector(".flashcard");

// Obtiene el contenedor interno que rota al mostrar pregunta/respuesta
const inner = document.querySelector(".flashcard-inner");

// Obtiene el elemento donde se muestra la PREGUNTA (lado frontal)
const qText = document.getElementById("card-question");

// Obtiene el elemento donde se muestra la RESPUESTA (lado trasero)
const aText = document.getElementById("card-answer");

// Obtiene la barra de progreso que indica el avance entre tarjetas
const progressBar = document.getElementById("progress-bar");

// Obtiene el botón para ir a la tarjeta anterior
const prevBtn = document.getElementById("prevBtn");

// Obtiene el botón para ir a la tarjeta siguiente o mostrar respuesta
const nextBtn = document.getElementById("nextBtn");

let index = 0;
let showingAnswer = false;

// Mostrar pregunta
function showQuestion() {
    qText.textContent = flashcards[index].question;

    // mostrar lado frontal
    inner.style.transform = "rotateY(0deg)";
    showingAnswer = false;

    progressBar.style.width = ((index + 1) / flashcards.length) * 100 + "%";
}

// Mostrar respuesta
function showAnswer() {
    aText.textContent = flashcards[index].answer;

    // mostrar reverso
    inner.style.transform = "rotateY(180deg)";
    showingAnswer = true;
}

// BOTÓN SIGUIENTE
nextBtn.addEventListener("click", () => {

    if (!showingAnswer) {
        // Si está en la pregunta - mostrar respuesta
        showAnswer();
    } else {

        // Si ya está en la respuesta - avanzar a la siguiente tarjeta
        // ¿Está en la última tarjeta?
        if (index === flashcards.length - 1) {
            // Volver al inicio
            index = 0;
        } else {
            // Pasar a la siguiente tarjeta
            index++;
        }

        showQuestion();
    }
});


// BOTÓN ANTERIOR
prevBtn.addEventListener("click", () => {
    if (index > 0) index--;
    showQuestion();
});

// CLICK MANUAL
card.addEventListener("click", () => {
    if (showingAnswer) showQuestion();
    else showAnswer();
});

// Inicializa con pregunta
showQuestion();
