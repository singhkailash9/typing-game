const quotes = [
    "The quick brown fox jumps over the lazy dog.",
    "Programming isn't about what you know, it's about what you can figure out.",
    "The only way to do great work is to love what you do.",
    "First, solve the problem. Then, write the code.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Experience is the name everyone gives to their mistakes.",
    "Simplicity is the soul of efficiency.",
    "Make it work, make it right, make it fast.",
    "There are only two hard things in Computer Science: cache invalidation and naming things.",
    "In some ways, programming is like painting. You start with a blank canvas and certain basic raw materials."
];

const textArea = document.getElementById("text-area");
const typingInput = document.getElementById("typing-input");
const wpm = document.getElementById("wpm");
const bestWpm = document.getElementById("best-wpm");
const newGameButton = document.getElementById("new-game-button");

let startTime;
let isTyping = false;
let bestScore = 0;

const startNewGame = ()=> {
    const randomIndex = Math.floor(Math.random()*quotes.length);
    textArea.innerText = quotes[randomIndex];
    typingInput.value = "";
    typingInput.disabled = false;
    typingInput.focus();
    document.body.style.backgroundColor = "rgb(217, 245, 245)";
    typingInput.style.backgroundColor = "white";
    isTyping = false;
    wpm.innerText = 0;
};

newGameButton.addEventListener("click", ()=>{
    startNewGame();
});

typingInput.addEventListener("input", () => {
    const currentInput = typingInput.value;
    const targetText = textArea.innerText;

    if(!isTyping) {
        isTyping = true;
        startTime = new Date().getTime();
    }
    let currentWpm = 0;

    if(isTyping){
        const currentTime = new Date().getTime();
        const timeElapsedInMinutes = (currentTime - startTime) / 60000;
        // assume 1 word = 5 characters
        const wordsTyped = currentInput.length/5;
        if(wordsTyped>1){
            currentWpm = Math.round(wordsTyped / timeElapsedInMinutes);
            wpm.innerText = currentWpm || 0;
        }
    }

    if(currentInput === targetText) {
        document.body.style.backgroundColor = "#90EE90";
        typingInput.disabled = true;
        if(currentWpm > bestScore){
            bestScore = currentWpm;
            bestWpm.innerText = bestScore;
        }
    }else if(!targetText.startsWith(currentInput)){
        typingInput.style.backgroundColor = "#FF7F7F";
    } else {
        typingInput.style.backgroundColor = "white";
    }

});