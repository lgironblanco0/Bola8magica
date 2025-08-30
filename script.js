document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('question-form');
    const questionInput = document.getElementById('question-input');
    const eightNumber = document.getElementById('eight-number');
    const answerElement = document.getElementById('answer');
    const submitButton = form.querySelector('button[type="submit"]'); // Seleccionamos el botón
    const eightBall = document.querySelector('.eight-ball'); // Seleccionamos la bola para la animación

    // Respuestas que la bola 8 puede dar
    const answers = [
        "Sí, definitivamente.",
        "Es un hecho.",
        "Sin duda alguna.",
        "Probablemente.",
        "Es mejor que no te lo diga ahora.",
        "Pregunta de nuevo más tarde.",
        "No lo cuentes con ello.",
        "Mi respuesta es no.",
        "Las probabilidades no son buenas.",
        "Muy dudoso.",
        "Totalmente.",
        "No.",
        "Sí."
    ];

    let hasAskedOnce = false; // Bandera para saber si ya se hizo la primera pregunta

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // Si el input está vacío y ya se preguntó, solo agitar la bola
        if (questionInput.value.trim() === '' && hasAskedOnce) {
            shakeAndAnswer();
            return;
        } 
        // Si el input está vacío y es la primera vez, no hacer nada
        else if (questionInput.value.trim() === '' && !hasAskedOnce) {
            alert("Por favor, escribe tu pregunta antes de presionar 'Preguntar'.");
            return;
        }

        // Si es la primera pregunta válida
        if (!hasAskedOnce) {
            hasAskedOnce = true;
            submitButton.textContent = "Agitar de nuevo"; // Cambia el texto del botón
            questionInput.placeholder = "Haz otra pregunta o agita para una nueva respuesta...";
        }
        
        shakeAndAnswer();
    });

    function shakeAndAnswer() {
        // Ocultar la respuesta anterior y mostrar el número 8
        eightNumber.classList.remove('hidden');
        answerElement.classList.add('hidden');
        answerElement.textContent = ''; // Limpiar la respuesta anterior

        // Añadir clase para la animación de agitación
        eightBall.classList.add('shake');
        
        // Simulación de "pensamiento" de la bola y agitación
        setTimeout(() => {
            // Quitar la clase de agitación
            eightBall.classList.remove('shake');

            // Generar una respuesta aleatoria
            const randomIndex = Math.floor(Math.random() * answers.length);
            const randomAnswer = answers[randomIndex];

            // Ocultar el 8 y mostrar la respuesta
            eightNumber.classList.add('hidden');
            answerElement.textContent = randomAnswer;
            answerElement.classList.remove('hidden');
            
        }, 2000); // 2 segundos de retraso para el efecto de agitación y la respuesta
    }
});