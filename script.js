const choices = document.querySelectorAll(".choice");
const userScoreSpan = document.getElementById("user-score");
const compScoreSpan = document.getElementById("comp-score");
const resultDiv = document.getElementById("result");

let userScore = 0;
let compScore = 0;

// Initial message
resultDiv.textContent = "Play your move!";

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const userChoice = choice.dataset.choice;
    playRound(userChoice);
  });
});

function playRound(userChoice) {
  const compChoice = getComputerChoice();
  const winner = getWinner(userChoice, compChoice);

  resetBorders();

  const userIcon = document.getElementById(userChoice);
  const compIcon = document.getElementById(compChoice);

  if (winner === "user") {
    userScore++;
    userScoreSpan.textContent = userScore;
    resultDiv.textContent = `You Won! Your ${capitalize(userChoice)} beats ${capitalize(compChoice)}.`;
    resultDiv.className = "message win";
    userIcon.classList.add("green-border");
    compIcon.classList.add("red-border");
  } else if (winner === "comp") {
    compScore++;
    compScoreSpan.textContent = compScore;
    resultDiv.textContent = `You Lose! ${capitalize(compChoice)} beats your ${capitalize(userChoice)}.`;
    resultDiv.className = "message lose";
    userIcon.classList.add("red-border");
    compIcon.classList.add("green-border");
  } else {
    resultDiv.textContent = `Match Draw! You both chose ${capitalize(userChoice)}.`;
    resultDiv.className = "message draw";
    userIcon.classList.add("yellow-border");
    compIcon.classList.add("yellow-border");
  }
}

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return options[randomIndex];
}

function getWinner(user, comp) {
  if (user === comp) return "draw";
  if (
    (user === "rock" && comp === "scissors") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissors" && comp === "paper")
  ) {
    return "user";
  } else {
    return "comp";
  }
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function resetBorders() {
  document.querySelectorAll(".icon").forEach(icon => {
    icon.classList.remove("green-border", "red-border", "yellow-border");
  });
}
