const tracker = document.querySelector("div");
let canClick = true;
let humanScore = 0;
let computerScore = 0;

tracker.style.maxHeight = '150px';
tracker.style.overflowY = 'auto';

function addLine(text){
    const line = document.createElement("p");
    line.textContent = text;
    tracker.appendChild(line);
    tracker.scrollTop = tracker.scrollHeight;
}

/* randomly selects computer throw*/

function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3);
    if (choice == 0){
        addLine("Computer chose rock.") 
        return "rock";
    }
    if (choice == 1){
        addLine("Computer chose paper.")
        return "paper";  
    }
    addLine("Computer chose scissors")
    return "scissors";
}

/* plays a round and determines win, loss or draw. */

function playRound(humanChoice, computerChoice){
    if(humanScore == 5 || computerScore == 5){
        canClick = false;
        return;
    }

    if (humanChoice === computerChoice){
        addLine("It's a draw")
    }

    else if (humanChoice === "rock" && computerChoice === "scissors" ||
        humanChoice === "paper" && computerChoice === "rock" ||
        humanChoice === "scissors" && computerChoice === "paper"){
            addLine(`${humanChoice} beats ${computerChoice}. You Win.`);
            humanScore++;
        }

    else {
        addLine(`${computerChoice} beats ${humanChoice}. You lose`)
        computerScore++
    }
    
    addLine(`The score is ${humanScore} : ${computerScore}`);
    if (humanScore == 5 || computerScore == 5){
        canClick = false;
    }
    return;

}

const buttons = document.querySelectorAll("ul button");

/* recieves player input directly from button click to play a round. Click is disabled
when the score limit is reached */

buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        if(!canClick) return;
        else{addLine(`You chose ${event.target.textContent.toLowerCase()}`)
        const choice = event.target.textContent.toLowerCase();
        playRound(choice, getComputerChoice())}
    })
});

