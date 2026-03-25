const quotes = [
    "The quick brown fox jumps over the lazy dog.",
    "Programming isn't about what you know, it's about what you can figure out.",
    "The only way to do great work is to love what you do."
];

const textQuote = document.getElementById("text-area");
const typingInput = document.getElementById("typing-input");
const wpm = document.getElementById("wpm");
const bestWpm = document.getElementById("best-wpm");
const newGameButton = document.getElementById("new-game-button");

const startNewGame = ()=> {
    const randomIndex = Math.floor(Math.random()*quotes.length);
    textQuote.innerText = quotes[randomIndex];
    typingInput.value = "";
    typingInput.disabled = false;
    typingInput.focus();
};

newGameButton.addEventListener("click", ()=>{
    startNewGame();
});