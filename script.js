let num = Math.floor(Math.random() * 10) + 1;
// let num = 7
count = 0
let userNumber = parseInt(prompt("Guess a number between 1 and 10:"));
while (userNumber != num && count <4) { // count <4 means user has 5 attempts
    if (userNumber < num) {
        userNumber = parseInt(prompt("Try Bigger Number:"));
    } else if (userNumber > num) {
        userNumber = parseInt(prompt("Try Smaller Number:"));
    }
    count++
}
let score = 5 - count
if(userNumber == num){
    // score --
    console.log("Congratulations! You guessed the correct number: " + num , "Your score is: " + score);
}
else{
    score = 0
    console.log("Game Over! The correct number was: " + num , "Your score is: " + score);
}