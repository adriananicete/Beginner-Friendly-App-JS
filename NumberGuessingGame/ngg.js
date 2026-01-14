console.log("Number Guessing Game");

function startSecretNumberGame() {
  let max = 10;
  let min = 1;
  let attempt = 5;

  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  let isWin = false;

  while (attempt > 0) {
    const userPrompt = prompt(
      `Enter your guess Number (${min}-${max}). Attempts left: ${attempt}`
    );
    const userGuess  = Number(userPrompt);

    if ( userGuess === randomNum){
        alert('🎉 You Win!!');
        console.log('🎉 You Win!!')
        isWin = true
        break;
    } else if ( userGuess < randomNum) {
        alert('Too Low');
    } else if ( userGuess > randomNum) {
        alert('Too High')
    } else {
        alert('Invalid input! Please enter a number')
    }

    attempt--
  }

  

  if(!isWin){
    alert(`Game Over! The secret number was ${randomNum}`);
  }

  const playAgainPrompt = prompt('Do you want to play again? (Yes/No)')
  const playAgain = playAgainPrompt ? playAgainPrompt.toLowerCase() : 'no'

  if(playAgain === 'yes'){
    startSecretNumberGame()
  } else {
     console.log("See you next time!")
  }
  console.log('The Secret Number was:', randomNum);
}

startSecretNumberGame();
