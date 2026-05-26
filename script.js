// Base de datos de palabras basadas estrictamente en la información provista
const database = [
    { word: "DEMOGRAFICO", hint: "Crecimiento poblacional que genera consumo excesivo de recursos y urbanización." },
    { word: "INDUSTRIALIZACION", hint: "Transición de una sociedad agrícola a una industrial. En México inició en el Porfiriato." },
    { word: "SUSTENTABILIDAD", hint: "Cultura y enfoque integrado a largo plazo para contrarrestar el impacto ambiental." },
    { word: "CONSTITUCION", hint: "Marco jurídico de 1917 que establece las bases del gobierno y los derechos humanos en México." },
    { word: "INSEGURIDAD", hint: "Problema con facetas alimentaria, social (precarización), política y jurídica." },
    { word: "RIQUEZA", hint: "Su distribución genera tensiones entre trabajadores y empresarios; regulada por el Estado." },
    { word: "ECOEFICIENTES", hint: "Procesos que reducen el impacto ambiental pero suelen olvidar el pilar social." },
    { word: "TERREMOTOS", hint: "Fenómenos naturales intensificados en impacto por el cambio climático mundial." },
    { word: "PETROLEO", hint: "Una de las fuentes de uso de energía tradicionales mencionadas en el texto." }
];

let chosenWord = "";
let chosenHint = "";
let guessedLetters = [];
let wrongAttempts = 0;
const maxAttempts = 6;

// Elementos del DOM
const wordDisplay = document.getElementById("word-display");
const hintText = document.getElementById("hint-text");
const wrongCounter = document.getElementById("wrong-counter");
const keyboard = document.getElementById("keyboard");
const btnReset = document.getElementById("btn-reset");
const btnModalReset = document.getElementById("btn-modal-reset");
const gameModal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const manParts = document.querySelectorAll(".man-part");

// Inicializar el juego
function initGame() {
    // 1. Resetear variables de estado
    const randomIndex = Math.floor(Math.random() * database.length);
    chosenWord = database[randomIndex].word;
    chosenHint = database[randomIndex].hint;
    guessedLetters = [];
    wrongAttempts = 0;

    // 2. Limpiar UI
    wrongCounter.textContent = wrongAttempts;
    hintText.textContent = chosenHint;
    gameModal.classList.remove("active");
    
    // Ocultar partes del muñeco
    manParts.forEach(part => part.classList.add("hidden"));

    // 3. Renderizar espacios de la palabra
    renderWordSlots();

    // 4. Crear teclado virtual
    renderKeyboard();
}

function renderWordSlots() {
    wordDisplay.innerHTML = "";
    for (let letter of chosenWord) {
        const slot = document.createElement("div");
        slot.classList.add("letter-slot");
        // Si la letra ya fue adivinada (o si hubiese espacios, aunque aquí no hay)
        if (guessedLetters.includes(letter)) {
            slot.textContent = letter;
            slot.classList.add("guessed");
        } else {
            slot.textContent = "";
        }
        wordDisplay.appendChild(slot);
    }
}

function renderKeyboard() {
    keyboard.innerHTML = "";
    const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    
    for (let letter of alphabet) {
        const button = document.createElement("button");
        button.classList.add("key");
        button.textContent = letter;
        
        button.addEventListener("click", () => handleLetterGuess(letter, button));
        keyboard.appendChild(button);
    }
}

function handleLetterGuess(letter, button) {
    button.disabled = true;

    if (chosenWord.includes(letter)) {
        button.classList.add("correct");
        guessedLetters.push(letter);
        renderWordSlots();
        checkWin();
    } else {
        button.classList.add("wrong");
        wrongAttempts++;
        wrongCounter.textContent = wrongAttempts;
        
        // Mostrar la siguiente parte del cuerpo del ahorcado
        if (manParts[wrongAttempts - 1]) {
            manParts[wrongAttempts - 1].classList.remove("hidden");
        }
        
        checkLose();
    }
}

function checkWin() {
    // Si todas las letras de la palabra elegida están en el arreglo de adivinadas
    const isWon = [...chosenWord].every(letter => guessedLetters.includes(letter));
    if (isWon) {
        setTimeout(() => showEndModal(true), 300);
    }
}

function checkLose() {
    if (wrongAttempts >= maxAttempts) {
        setTimeout(() => showEndModal(false), 300);
    }
}

function showEndModal(isWin) {
    gameModal.classList.add("active");
    if (isWin) {
        modalTitle.textContent = "¡Excelente Trabajo! 🎉";
        modalTitle.style.color = "var(--accent-green)";
        modalMessage.innerHTML = `Lograste descifrar la palabra <strong>${chosenWord}</strong> con éxito.<br><br><em>¡Sigue aprendiendo sobre sustentabilidad y desarrollo!</em>`;
    } else {
        modalTitle.textContent = "Juego Terminado 😢";
        modalTitle.style.color = "var(--accent-red)";
        modalMessage.innerHTML = `Te has quedado sin intentos. La palabra correcta era: <strong>${chosenWord}</strong>.<br><br>¡Inténtalo de nuevo para mejorar tu puntaje!`;
    }
}

// Listeners de reinicio
btnReset.addEventListener("click", initGame);
btnModalReset.addEventListener("click", initGame);

// Arrancar por primera vez al cargar la página
window.addEventListener("DOMContentLoaded", initGame);
