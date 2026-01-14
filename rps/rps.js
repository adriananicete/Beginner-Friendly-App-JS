function rockPaperScissorsGame() {
    console.log('Getting Started With the Rock, Paper, Scissors Game')

    const userPrompt = prompt("Enter Rock, Paper, and Scissor");
    let userChoice = userPrompt.toLowerCase();

    let computerChoice;
    const randomNum = Math.floor(Math.random() * 3) + 1

    if(randomNum === 1) {
        computerChoice = 'rock';
    } else if(randomNum === 2) {
        computerChoice = 'paper';
    } else {
        computerChoice = 'scissor'
    }

    console.log('User selected: ', userChoice)
    console.log('Computer selected: ', computerChoice)

    if(
        (userChoice === 'rock' && computerChoice === 'scissor') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissor' && computerChoice === 'paper')
    ) {
        alert('The User Win!')
    } else if (userChoice === computerChoice){
        console.log("The Game is a Tie")
    } else if (
        (computerChoice === 'rock' && userChoice === 'scissor') ||
        (computerChoice === 'paper' && userChoice === 'rock') ||
        (computerChoice === 'scissor' && userChoice === 'paper')
    ) {
        alert('The Computer Win!')
        console.log('Computer Wins!')
    } else {
        alert('Invalid Input')
        console.log('Invalid Input')
    }

    const playAgainPrompt = prompt('Do you want to play again? (Yes/No)')
    const playAgain = playAgainPrompt ? playAgainPrompt.toLowerCase() : 'no'

    if (playAgain === 'yes'){
        rockPaperScissorsGame()
    } else {
        console.log('Thanks for Playing! See you Next Time')
    }

}

rockPaperScissorsGame()