const textInput = document.getElementById("textInput");
const output = document.getElementById("output");

textInput.addEventListener("input", () => {
    if (textInput.value.trim() === "") {
        output.textContent = "Type Something...";
    } else {
        output.textContent = textInput.value;
    }
});