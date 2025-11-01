let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:

function generateTarget() {
  return Math.floor(Math.random() * 10);
}
function compareGuesses(humanGuess, computerGuess, target) {
  const humanDifference = Math.abs(target - humanGuess);
  const computerDifference = Math.abs(target - computerGuess);
  if (humanGuess < 0 || humanGuess > 9) {
    alert('Your guess is out of range! Please enter a number between 0 and 9.');
    return false;
  }
  if (humanDifference < computerDifference) {
    return true;
  } else if (humanDifference > computerDifference) {
    return false;
  }
  return humanDifference <= computerDifference;
}

function updateScore(winner) {
  if (winner === 'human') {
    humanScore++;
  } else {
    computerScore++;
  }
}

function advanceRound() {
  currentRoundNumber++;

}
