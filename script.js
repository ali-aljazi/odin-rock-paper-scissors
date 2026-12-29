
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

/* interprets player choice through click */

function getHumanChoice(event){
    const clickedButton = event.target;
    const result = clickedButton.textContent.toLowerCase();
    console.log(result)
}

/* plays a round and determines win, loss or draw. */

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        console.log("It's a draw")
        return 2
    }

    else if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            console.log("Rock beats scissors. You win.")
            return 1
        }
        else{
            console.log("Paper beats rock. You lose.")
            return 0
        }
    }
     else if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            console.log("Paper beats rock. You win.")
            return 1
        }
        else {
            console.log("Scissors beats paper. You lose.")
            return 0
        }
     }
     else{
        if (computerChoice === "paper"){
            console.log("Scissors beats paper. You win.")
            return 1
        }
        else{
            console.log("Rock beats scissors. You lose")
            return 0
        }
     }

}

/* Plays a full game of rock paper scissors. First to 5 wins */

function playGame(humanScore = 0, computerScore = 0){
    let round = 1;
    while(humanScore < 5 && computerScore < 5){
       winner = playRound(getHumanChoice(), getComputerChoice())
       if (winner === 0){
            computerScore++
       }
       if (winner === 1){
            humanScore++
       }
       console.log(`Score after round ${round} is ${humanScore} : ${computerScore}`)
       round++
    }
    console.log(`Final score is ${humanScore} : ${computerScore}`)
    if (humanScore == 5){
        console.log("You win.")
    }
    else{
        console.log("You lose")
    }
}


const buttons = document.querySelectorAll("ul button");

buttons.forEach((button) => {
    button.addEventListener('click', getHumanChoice)

});