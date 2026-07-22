function getComputerChoice() {
    return Math.floor(Math.random()*3);
}

function getHumanChoice() {
    return prompt("What's your choice?").toLowerCase();
}

const rpsOptions = ["rock", "paper", "scissors"];

function playRound(humanChoice, computerChoice) {
    const history = document.querySelector(".history");
    const roundResult = document.createElement("li");
    history.appendChild(roundResult);
    switch ((rpsOptions.indexOf(humanChoice) - computerChoice + 3) % 3) {
        case 2:
            roundResult.textContent = `You lose! ${rpsOptions[computerChoice]} beats ${humanChoice}`;
            computerScore++;
            break;
        case 1:
            roundResult.textContent = `You win! ${humanChoice} beats ${rpsOptions[computerChoice]}`;
            humanScore++;
            break;
        case 0:
            roundResult.textContent = `${humanChoice} vs ${rpsOptions[computerChoice]}, It's a tie`;
            break;
    }
    rounds += 1;
}

// function playGame() {

//     let humanScore = 0;
//     let computerScore = 0;

//     for (i = 0; i < 5; i++) {
//         playRound(getHumanChoice(), getComputerChoice());
//     }

//     console.log(`The final score is ${humanScore} - ${computerScore} `);
// }

// playGame();

let humanScore = 0;
let computerScore = 0;
let rounds = 0;

function getWinner() {
    if (humanScore > computerScore) {
        return `Human wins! Final score human ${humanScore} - computer ${computerScore}.`
    } else if (humanScore < computerScore) {
        return `Computer wins! Final score human ${humanScore} - computer ${computerScore}.`
    } else {
        return `It's a tie! Final score human ${humanScore} - computer ${computerScore}.`
    }
}

const buttons = document.querySelectorAll("button");
buttons.forEach(button => {
    button.addEventListener("click", (e) =>{
        if (rounds === 5) {
            humanScore = 0;
            computerScore = 0;
            rounds = 0;
            document.querySelector(".history").replaceChildren();
        }
        playRound(e.target.id, getComputerChoice());
        if (rounds != 5) {
            score.textContent = `Current score: human ${humanScore} - computer ${computerScore}.`
        } else {
            score.textContent = getWinner();
        }
    })
});

const score = document.querySelector(".score");