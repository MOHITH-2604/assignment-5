function checkAnswer() {
    const userAnswer = document.getElementById("answer").value.toUpperCase();
    const result = document.getElementById("result");

    if (userAnswer === "WAD") {
        result.innerText = "Correct!";
    } else {
        result.innerText = "Incorrect. The correct answer is WAD.";
    }
}
