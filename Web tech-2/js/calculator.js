// Select the marks form
const marksForm = document.getElementById("marksForm");

// Handle form submission
marksForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get marks from all five subjects
    const marks = [
        Number(document.getElementById("mark1").value),
        Number(document.getElementById("mark2").value),
        Number(document.getElementById("mark3").value),
        Number(document.getElementById("mark4").value),
        Number(document.getElementById("mark5").value)
    ];

    const result = document.getElementById("calculatorResult");

    // Validate marks
    for (let i = 0; i < marks.length; i++) {

        if (
            document.getElementById("mark" + (i + 1)).value === "" ||
            marks[i] < 0 ||
            marks[i] > 100
        ) {
            result.style.color = "red";
            result.textContent =
                "Please enter valid marks between 0 and 100 in all subjects.";
            return;
        }
    }

    // Calculate total marks
    const total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    // Calculate percentage
    const percentage = total / 5;

    // Assign grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Display result
    result.style.color = "green";

    result.innerHTML = `
        <h3>Your Result</h3>
        <p>Total Marks: ${total} / 500</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
        <p>Grade: ${grade}</p>
    `;

});


// Reset calculator result
marksForm.addEventListener("reset", function() {

    document.getElementById("calculatorResult").textContent = "";

});