const prompt = require("prompt-sync")();

let wins = 0;
let losses = 0;
let ties = 0;

while (true) {
    const playerchoice = prompt("Enter rock, paper or scissors or q to quit: ");

    if (playerchoice.toLowerCase() === "q") {
        break;
    }

    if (playerchoice.toLowerCase() !== "rock" && playerchoice.toLowerCase !== "paper" && playerchoice.toLowerCase() !== "scissors") {
        console.log("Please enter a valid choice...");
        continue;
    }

    const choices = ["rock", "paper", "scissors"];
    const random_idx = Math.round(Math.random()*2);

    const computer_choice = choices[random_idx];
    console.log("The computer choice is: ",computer_choice);
    if (playerchoice === computer_choice) {
        console.log("its a tie!!");
        ties++;
    } else if ((playerchoice.toLowerCase() === "rock" && computer_choice == "scissors") ||
                (playerchoice.toLowerCase() === "scissors" && computer_choice == "paper") ||
                (playerchoice.toLowerCase() === "paper" && computer_choice == "rock")
                ) {
                    console.log("its a win!!!");
                    wins++;
                } else {
                    console.log("Lost!!!!!");
                    losses++;
                }
    
}

console.log("Wins: ", wins, "Losses: ", losses, "Ties: ", ties);

