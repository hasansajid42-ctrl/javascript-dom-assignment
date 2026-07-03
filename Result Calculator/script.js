const bangla = document.getElementById("bangla");
const english = document.getElementById("english");
const math = document.getElementById("math");

const calculateBtn = document.getElementById("calculateBtn");

const total = document.getElementById("total");
const average = document.getElementById("average");
const grade = document.getElementById("grade");

calculateBtn.addEventListener("click", () => {
    const banglaMarks = Number(bangla.value);
    const englishMarks = Number(english.value);
    const mathMarks = Number(math.value);

    // Total & Average
    const totalMarks = banglaMarks + englishMarks + mathMarks;
    const averageMarks = totalMarks / 3;

    // Grade
    let resultGrade;

    if (averageMarks >= 80) {
        resultGrade = "A+";
    } else if (averageMarks >= 70) {
        resultGrade = "A";
    } else if (averageMarks >= 60) {
        resultGrade = "A-";
    } else if (averageMarks >= 50) {
        resultGrade = "B";
    } else if (averageMarks >= 40) {
        resultGrade = "C";
    } else if (averageMarks >= 33) {
        resultGrade = "D";
    } else {
        resultGrade = "F";
    }

    total.textContent = totalMarks;
    average.textContent = averageMarks.toFixed(2);
    grade.textContent = resultGrade;
});