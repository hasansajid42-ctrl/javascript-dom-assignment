const quotes = [
    "Believe in yourself and all that you are.",
    "Success is the sum of small efforts repeated every day.",
    "Dream big and dare to fail.",
    "The best way to predict the future is to create it.",
    "Don't watch the clock; do what it does. Keep going."
];

const quote = document.getElementById("quote");
const quoteBtn = document.getElementById("quoteBtn");

quoteBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quote.textContent = quotes[randomIndex];
});