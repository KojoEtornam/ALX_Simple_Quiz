function checkAnswer() {
    // Step 1: Define the correct answer
    const correctAnswer = "4";

    // Step 2: Get the user's selected answer
    const selectedOption = document.querySelector('input[name="quiz"]:checked');

    let userAnswer = "";
    if (selectedOption) {
        userAnswer = selectedOption.value;
    }

    // Step 3: Get the feedback paragraph
    const feedback = document.getElementById("feedback");

    // Step 4: Compare the answer and give feedback
    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "#28a745"; // Optional: green color for success
    } else {
        feedback.textContent = "That's incorrect. Try again!";
        feedback.style.color = "#dc3545"; // Optional: red color for error
    }
}

// Step 5: Add event listener to the submit button
const submitButton = document.getElementById("submit-answer");
submitButton.addEventListener("click", checkAnswer);
