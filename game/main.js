const currentWord = document.querySelector("#current-word");
const wordInput = document.querySelector("#word-input");
const message = document.querySelector("#message");
const scoreDisplay = document.querySelector("#score");
const timeDisplay = document.querySelector("#time");

// console.log(currentWord, wordInput, message, scoreDisplay, timeDisplay)

let time = 6;
let score = 0;

// Array of Words
const words = [
  "hat",
  "river",
  "lucky",
  "statue",
  "stubborn",
  "cocktail",
  "runaway",
  "joke",
  "developer",
  "establishment",
  "hero",
  "javascript",
  "nutrition",
  "revolver",
  "echo",
  "siblings",
  "investigate",
  "horrendous",
  "symptom",
  "laughter",
  "magic",
  "master",
  "space",
  "definition",
];

window.addEventListener("DOMContentLoaded", init);

function init(e) {
  // console.log("hi")
  showWords(words);
  wordInput.addEventListener("input", startMatch);
  setInterval(countdown, 1000);
  setInterval(gameOver, 100);
}

function showWords(words) {
  let randomIndex = Math.floor(Math.random() * words.length);
  //   console.log(randomIndex);
  currentWord.innerHTML = words[randomIndex];
}

function startMatch() {
  if (currentWord.textContent === wordInput.value) {
    showWords(words);
    score++;
    time = 6;
    message.innerHTML = "Correct!!";
    wordInput.value = "";
  } else {
    message.innerHTML = "In-Correct!!";
  }

  scoreDisplay.innerHTML = score;
}

function countdown() {
  if (time > 0) {
    time--;
    timeDisplay.innerHTML = time;
  }
}

function gameOver() {
  if (time === 0) {
    message.innerHTML = "Game Over!!";
    document.querySelector("#word-input").disabled = true;
  }
}


// git config --global user.email ""
// git config --global user.name ""