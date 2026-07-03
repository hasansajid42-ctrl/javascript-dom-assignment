const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");

const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

function generatePassword(length = 8) {
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}

generateBtn.addEventListener("click", () => {
    passwordInput.value = generatePassword(8);
});