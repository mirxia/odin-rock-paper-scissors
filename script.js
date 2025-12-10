let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.floor(Math.random()*3);
    switch (choice) {
        case 0:
            choice = `rock`;
            break;
        case 1:
            choice = `paper`;
            break;
        case 2:
            choice = `scissors`;
            break;
    }
    return choice;
}

function getHumanChoice() {
    return prompt("What's your choice?").toLowerCase();
}

