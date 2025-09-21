const minNumber = 40;
const maxNumber = 100;

const answer = Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber)

let attempts = 0;
let running = true;
let guess;

while (running) {
    guess = window.prompt(`Enter a number between ${minNumber} and ${maxNumber}`)
    guess = Number(guess)
    console.log(typeof guess, guess)

    if (isNaN(guess)) {
        window.alert("Enter a valid numer")
    }
    else if (guess < minNumber || guess > maxNumber) {
        window.alert("Enter a valid numer")
    }
    else {
        attempts++
       if(guess>answer){
        window.prompt("Too high")
       }else if(guess<answer){
        window.prompt("Too low")
       }else{
        window.prompt(`Hey , you have found the answer which is ${answer}. It took you ${attempts} attempts to find it`)
        running = false;
       }
    }





}
