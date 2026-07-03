const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

document.getElementById("add").addEventListener("click", () => {
    result.textContent = "Result: " + (Number(num1.value) + Number(num2.value));
});

document.getElementById("subtract").addEventListener("click", () => {
    result.textContent = "Result: " + (Number(num1.value) - Number(num2.value));
});

document.getElementById("multiply").addEventListener("click", () => {
    result.textContent = "Result: " + (Number(num1.value) * Number(num2.value));
});

document.getElementById("divide").addEventListener("click", () => {
    if (Number(num2.value) === 0) {
        result.textContent = "Result: Cannot divide by zero!";
    } else {
        result.textContent = "Result: " + (Number(num1.value) / Number(num2.value));
    }
});