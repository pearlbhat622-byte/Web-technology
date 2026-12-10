// Get logged-in student data
const studentData = sessionStorage.getItem("loggedInStudent");

// Check whether student is logged in
if (!studentData) {

    window.location.href = "login.html";

} else {

    const student = JSON.parse(studentData);

    // Set avatar according to registered gender
const resultsAvatar = document.getElementById("resultsAvatar");

if (resultsAvatar) {
    const gender = (student.gender || "").toLowerCase();

    resultsAvatar.textContent =
        gender === "male" ? "👨🏻" :
        gender === "female" ? "👩🏻" : "👤";
}

    // Display student name and roll number
    document.getElementById("resultStudentName").textContent =
        student.name;

    document.getElementById("resultStudentRoll").textContent =
        "Roll No. " + student.roll;


    // Calculate total marks
    const totalMarks = student.marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);


    // Calculate percentage
    const maximumMarks = student.marks.length * 100;

    const percentage = (totalMarks / maximumMarks) * 100;


    // Demonstration SGPA calculation
    const sgpa = percentage / 10;


    // Display result card
    const resultsContainer =
        document.getElementById("resultsContainer");

    resultsContainer.innerHTML = `
        <div class="result-card">

            <div class="semester-box semester-3">
                <strong>${student.semester}</strong>
                <span>Semester</span>
            </div>

            <div class="result-info">

                <span>
                    SGPA: <b>${sgpa.toFixed(2)}</b>
                </span>

                <span class="separator">|</span>

                <span>
                    Percentage: <b>${percentage.toFixed(2)}%</b>
                </span>

            </div>

            <div class="status pass">
                Calculated
            </div>

            <a href="courses.html" class="details-btn">
                View Details
            </a>

        </div>
    `;


    // Update CGPA Summary
    document.getElementById("totalSemesters").textContent = "1";

    document.getElementById("currentCGPA").textContent =
        sgpa.toFixed(2);

    document.getElementById("overallPercentage").textContent =
        percentage.toFixed(2) + "%";

}