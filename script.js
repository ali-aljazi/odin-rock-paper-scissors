const tracker = document.querySelector("div");
let canClick = true;
let humanScore = 0;
let computerScore = 0;

/* randomly selects computer throw*/

function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3);
    if (choice == 0){
        console.log("Computer chose rock.") 
        return "rock";
    }
    if (choice == 1){
        console.log("Computer chose paper.")
        return "paper";  
    }
    console.log("Computer chose scissors")
    return "scissors";
}

/* plays a round and determines win, loss or draw. */

function playRound(humanChoice, computerChoice){
    if(humanScore == 5 || computerScore == 5){
        canClick = false;
        return;
    }

    if (humanChoice === computerChoice){
        console.log("It's a draw")
    }

    else if (humanChoice === "rock" && computerChoice === "scissors" ||
        humanChoice === "paper" && computerChoice === "rock" ||
        humanChoice === "scissors" && computerChoice === "paper"){
            console.log(`${humanChoice} beats ${computerChoice}. You Win.`);
            humanScore++;
        }

    else {
        console.log(`${computerChoice} beats ${humanChoice}. You lose`)
        computerScore++
    }
    
    console.log(`The score is ${humanScore} : ${computerScore}`);
    if (humanScore == 5 || computerScore == 5){
        canClick = false;
    }
    return;
    


}

const buttons = document.querySelectorAll("ul button");

buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        if(!canClick) return;
        else{console.log(`You chose ${event.target.textContent.toLowerCase()}`)
        const choice = event.target.textContent.toLowerCase();
        playRound(choice, getComputerChoice())}
    })
});

