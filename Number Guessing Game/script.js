const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

// Random number between 1 and 100
const randomNumber = Math.floor(Math.random() * 100) + 1;

checkBtn.addEventListener("click", () => {
    const guess = Number(guessInput.value);

    if (guess < 1 || guess > 100) {
        result.textContent = "Please enter a number between 1 and 100.";
    } else if (guess > randomNumber) {
        result.textContent = "Too High";
    } else if (guess < randomNumber) {
        result.textContent = "Too Low";
    } else {
        result.textContent = "🎉 Correct Answer!";
    }
});