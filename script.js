function getComputerChoice() {
    return Math.floor(Math.random()*3);
}

function getHumanChoice() {
    return prompt("What's your choice?").toLowerCase();
}

const rpsOptions = ["rock", "paper", "scissors"];

function playRound(humanChoice, computerChoice) {
    switch ((rpsOptions.indexOf(humanChoice) - computerChoice + 3) % 3) {
        case 2:
            console.log(`You lose! ${rpsOptions[computerChoice]} beats ${humanChoice}`);
            computerScore++;
            break;
        case 1:
            console.log(`You win! ${humanChoice} beats ${rpsOptions[computerChoice]}`);
            humanScore++;
            break;
        case 0:
            console.log(`${humanChoice} vs ${rpsOptions[computerChoice]}, It's a tie`);
            break;
    }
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

const buttons = document.querySelectorAll("button");
buttons.forEach(button => {
    button.addEventListener("click", (e) =>{
        playRound(e.target.id, getComputerChoice());
    })
});