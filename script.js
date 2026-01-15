const min = 1;
const max = 100;
answer = Math.floor(Math.random() * (max - min + 1) + min);

// console.log(answer);

let guess;
let attempts = 0;
let isStarted = true;

while (isStarted) {
  guess = window.prompt(`Guess the number from ${min} - ${max}.`);
  guess = Number(guess);
  // console.log(typeof guess, guess);
  if (isNaN(guess)) {
    window.alert("Enter the Valid Number!");
  } else if (guess < min || guess > max) {
    window.alert("Enter the Valid Number!");
  } else {
    attempts++;
    if (guess > answer) {
      window.alert("The number is Too high!");
    } else if (guess < answer) {
      window.alert("the number is too low!");
    } else {
      window.alert(
        `Your guess is right! ${answer} is the number, it took you ${attempts} attempts to guess!`
      );
      isStarted = false;
    }
  }
}
