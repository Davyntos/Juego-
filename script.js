// Base de datos completa ampliada y corregida
const database = [
    { word: "DEMOGRAFICO", hint: "Crecimiento poblacional que genera consumo excesivo de recursos y urbanización." },
    { word: "INDUSTRIALIZACION", hint: "Transición de una sociedad agrícola a una industrial. En México inició en el Porfiriato o creación de industrias predominantes." },
    { word: "SUSTENTABILIDAD", hint: "Cultura y enfoque integrado a largo plazo para contrarrestar el impacto ambiental." },
    { word: "CONSTITUCION", hint: "Marco jurídico de 1917 que establece las bases del gobierno y los derechos humanos en México." },
    { word: "INSEGURIDAD", hint: "Problema con facetas alimentaria, social (precarización), política y jurídica." },
    { word: "RIQUEZA", hint: "Su distribución genera tensiones entre trabajadores y empresarios; regulada por el Estado." },
    { word: "ECOEFICIENTES", hint: "Procesos que reducen el impacto ambiental pero suelen olvidar el pilar social." },
    { word: "TERREMOTOS", hint: "Fenómenos naturales intensificados en impacto por el cambio climático mundial." },
    { word: "PETROLEO", hint: "Una de las fuentes de uso de energía tradicionales mencionadas en el texto." },
    { word: "CRECIMIENTO DEMOGRAFICO", hint: "Aumento de la población de un determinado territorio durante un periodo determinado." },
    { word: "USO DE LA ENERGIA", hint: "Capacidad de llevar un trabajo, obtenida de fuentes como hidroelectricidad, viento o radiación solar." },
    { word: "FENOMENOS NATURALES", hint: "Cambios producidos en la naturaleza que se han intensificado en los últimos años debido al cambio climático." },
    { word: "ESTADO REGULADOR", hint: "Entidad encargada de regular la conducta humana con penalizaciones para mantener el orden." },
    { word: "CONSTITUCION POLITICA", hint: "Norma fundamental o carta magna que rige jurídicamente al país y define las relaciones entre los poderes." },
    { word: "INSEGURIDAD ALIMENTARIA", hint: "Incapacidad de los hogares para adquirir o producir los suministros de alimentos necesarios." },
    { word: "INSEGURIDAD SOCIAL", hint: "Sensación de riesgo reflejada por la propagación de situaciones inestables en el mercado laboral." },
    { word: "DISTRIBUCION DE LA RIQUEZA", hint: "Forma en la cual el producto total generado por un país se reparte entre los trabajadores y los empresarios." },
    { word: "PRODUCCION MAS LIMPIA", hint: "Estrategia ambiental preventiva integrada que se aplica a procesos y servicios a fin de aumentar la eficiencia." },
    { word: "ECO EFICIENCIA", hint: "Proporcionar bienes y servicios a un precio competitivo de forma que se reduzca progresivamente el impacto ambiental." },
    { word: "PLANES DE DESARROLLO", hint: "Planeación municipal vinculada con los Sistemas Nacional y Estatal para el desarrollo integral." }
];

// Variables del estado global del juego
let gameWordsPool = []; 
let currentWordIndex = 0; 
let wordsGuessedSuccessfully = 0; 

let players = []; 
let currentPlayerIndex = 0; 

let chosenWord = "";
let chosenHint = "";
let guessedLetters = [];
let wrongAttempts = 0;
const maxAttempts = 6;

// Elementos del DOM
const setupContainer = document.getElementById("setup-container");
const mainGameContent = document.getElementById("main-game-content");
const btnStartGame = document.getElementById("btn-start-game");
const wordRoundCounter = document.getElementById("word-round-counter");
const currentPlayerTurn = document.getElementById("current-player-turn");

const wordDisplay = document.getElementById("word-display");
const hintText = document.getElementById("hint-text");
const wrongCounter = document.getElementById("wrong-counter");
const keyboard = document.getElementById("keyboard");
const btnReset = document.getElementById("btn-reset");
const btnGoToMenu = document.getElementById("btn-go-to-menu");
const btnModalReset = document.getElementById("btn-modal-reset");
const btnModalMenu = document.getElementById("btn-modal-menu");
const gameModal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const manParts = document.querySelectorAll(".man-part");

// Evento para iniciar el juego desde el menú
btnStartGame.addEventListener("click", () => {
    players = [];
    const p1 = document.getElementById("player1").value.trim();
    const p2 = document.getElementById("player2").value.trim();
    const p3 = document.getElementById("player3").value.trim();

    if (p1 !== "") players.push(p1);
    if (p2 !== "") players.push(p2);
    if (p3 !== "") players.push(p3);

    if (players.length === 0) {
        players.push("Jugador 1");
    }

    setupContainer.style.display = "none";
    mainGameContent.style.display = "block";

    startNewGameSession();
});

function startNewGameSession() {
    currentWordIndex = 0;
    wordsGuessedSuccessfully = 0;
    currentPlayerIndex = 0;

    const shuffled = [...database].sort(() => 0.5 - Math.random());
    gameWordsPool = shuffled.slice(0, 6);

    loadWord();
}

function loadWord() {
    chosenWord = gameWordsPool[currentWordIndex].word;
    chosenHint = gameWordsPool[currentWordIndex].hint;
    guessedLetters = [];
    wrongAttempts = 0;

    wordRoundCounter.textContent = currentWordIndex + 1;
    updateTurnDisplay();

    wrongCounter.textContent = wrongAttempts;
    hintText.textContent = chosenHint;
    gameModal.classList.remove("active");
    btnModalMenu.style.display = "none"; // Ocultar botón de menú secundario
    
    manParts.forEach(part => part.classList.add("hidden"));

    renderWordSlots();
    renderKeyboard();
}

function updateTurnDisplay() {
    currentPlayerTurn.textContent = players[currentPlayerIndex];
}

function nextTurn() {
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    updateTurnDisplay();
}

function renderWordSlots() {
    wordDisplay.innerHTML = "";
    for (let letter of chosenWord) {
        const slot = document.createElement("div");
        slot.classList.add("letter-slot");
        
        if (letter === " " || letter === "-") {
            slot.textContent = " ";
            slot.style.borderBottom = "none";
            slot.style.width = "20px";
        } else if (guessedLetters.includes(letter)) {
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
        
        if (manParts[wrongAttempts - 1]) {
            manParts[wrongAttempts - 1].classList.remove("hidden");
        }
        
        checkLose();
    }
    
    nextTurn();
}

function checkWin() {
    const isWon = [...chosenWord].every(letter => letter === " " || letter === "-" || guessedLetters.includes(letter));
    if (isWon) {
        wordsGuessedSuccessfully++;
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
    
    if (currentWordIndex < 5) {
        btnModalReset.textContent = "Siguiente Palabra";
    } else {
        btnModalReset.textContent = "Ver Resultados Finales";
    }

    if (isWin) {
        modalTitle.textContent = "¡Excelente Trabajo! 🎉";
        modalTitle.style.color = "var(--accent-green)";
        modalMessage.innerHTML = `Lograron descifrar la palabra: <strong>${chosenWord}</strong>.<br><br><em>¡Sigan trabajando en equipo!</em>`;
    } else {
        modalTitle.textContent = "Palabra No Descifrada 😢";
        modalTitle.style.color = "var(--accent-red)";
        modalMessage.innerHTML = `Se han quedado sin intentos. La palabra correcta era: <strong>${chosenWord}</strong>.`;
    }
}

// Lógica del botón del modal
btnModalReset.addEventListener("click", () => {
    if (currentWordIndex < 5) {
        currentWordIndex++;
        loadWord();
    } else {
        // Pantalla de balance final de la ronda de 6 palabras
        modalTitle.textContent = "Fin de la Ronda 🏁";
        modalTitle.style.color = "var(--primary)";
        modalMessage.innerHTML = `El juego ha terminado.<br><br><strong>Resultado del Equipo:</strong><br>Adivinaron con éxito <strong>${wordsGuessedSuccessfully} de 6</strong> palabras.<br><br>¿Qué desean hacer ahora?`;
        btnModalReset.textContent = "Jugar otra ronda";
        btnModalMenu.style.display = "block"; // Mostrar opción de ir al menú
        
        currentWordIndex = -1; 
    }
    
    if(currentWordIndex === -1) {
        startNewGameSession();
    }
});

// Función para regresar al menú principal limpiando campos anteriores
function goToMainMenu() {
    gameModal.classList.remove("active");
    mainGameContent.style.display = "none";
    setupContainer.style.display = "block";
    
    // Limpiar inputs de nombres
    document.getElementById("player1").value = "";
    document.getElementById("player2").value = "";
    document.getElementById("player3").value = "";
}

// Eventos de regreso al menú principal
btnGoToMenu.addEventListener("click", goToMainMenu);
btnModalMenu.addEventListener("click", goToMainMenu);

// Reinicio manual de la ronda actual
btnReset.addEventListener("click", startNewGameSession);
