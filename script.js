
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

/* prompt player for throw */

function getHumanChoice(){
    let valid = false
    while (!valid){
        choice = prompt("Choose rock, paper, or scissors?").toLowerCase();
        if (choice === "rock" || choice === "paper" || choice === "scissors"){
            console.log(`You chose ${choice}.`)
            return choice
        }
        console.log("invalid choice")
    }
}

let humanScore = 0;
let computerScore = 0;


/* plays a round and returns 0 if human loses and 1 if human wins.
   recursive call to function for a draw. */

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

/* Plays a full game of rock paper scissors. First to 3 wins */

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
    button.addEventListener('click', (event) =>{
        console.log('clicked')
    })
})