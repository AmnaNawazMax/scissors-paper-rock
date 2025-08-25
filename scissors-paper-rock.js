let choices = document.querySelectorAll(".choice");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let compPoints = document.querySelector("#comp-points");
let userPoints = document.querySelector("#user-points");
let userScore = 0;
let compScore = 0;

const drawGame = () => {
  msg.innerText = "Game draw! Play again.";
  msgContainer.style.backgroundColor = "#0d1b2a";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userPoints.innerText = userScore;
    msg.innerText = `You win! your ${userChoice} beats ${compChoice}`;
    msgContainer.style.backgroundColor = "green";
  } else {
    compScore++;
    compPoints.innerText = compScore;
    msg.innerText = `You lose! ${compChoice} beats your ${userChoice} `;
    msgContainer.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  let compChoice = genCompChoice();

  if (userChoice === compChoice) return drawGame();

  let userWin =
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "scissors" && compChoice === "paper") ||
    (userChoice === "paper" && compChoice === "rock");

  showWinner(userWin, userChoice, compChoice);

  // let userWin = true;

  // if (userChoice === "rock") {
  //   // paper, scissors
  //   userWin = compChoice === "paper" ? false : true;
  // } else if (userChoice === "paper") {
  //   // scissors , rock
  //   userWin = compChoice === "scissors" ? false : true;
  // } else if (userChoice === "scissors") {
  //   //paper, rock
  //   userWin = compChoice === "rock" ? false : true;
  // }
  // showWinner(userWin);
};

// generating computer choice

const genCompChoice = () => {
  let options = ["rock", "paper", "scissors"];
  let randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice, genCompChoice);
  });
});
