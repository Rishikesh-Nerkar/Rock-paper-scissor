let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msgTxt = document.querySelector("#msgTxt");
let resultBox = document.querySelector(".result");
let userScoreDis = document.querySelector("#user-score");
let compScoreDis = document.querySelector("#comp-score");

let genComputerChoice = () => {
  let options = ["scissor", "paper", "rock"];
  let randomValue = Math.floor(Math.random() * 3);
  return options[randomValue];
};

let gameDraw = () => {
  resultBox.style.backgroundColor = "#669BBC";
  msgTxt.innerText = "Draw";
};

const showWiner = (userWins, userChoice, comChoice) => {
  if (userWins == true) {
    userScore++;
    userScoreDis.innerText = userScore;
    msgTxt.innerText = `You win! your ${userChoice} beats ${comChoice}`;
    resultBox.style.backgroundColor = "#003049";
  } else {
    compScore++;
    compScoreDis.innerText = compScore;
    msgTxt.innerText = `You lost. ${comChoice} beats your ${userChoice}`;
    resultBox.style.backgroundColor = "#780000";
  }
};

let playGame = (userChoice) => {
  let compChoice = genComputerChoice();

  //winning conditions
  if (userChoice === compChoice) {
    gameDraw();
  } else {
    let userWins = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWins = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWins = compChoice === "rock" ? true : false;
    } else {
      //rock, paper
      userWins = compChoice === "rock" ? false : true;
    }
    showWiner(userWins, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
