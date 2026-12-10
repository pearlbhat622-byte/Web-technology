
// Get logged-in student details
const studentData = sessionStorage.getItem("loggedInStudent");

// Redirect if nobody is logged in
if (!studentData) {
    window.location.href = "login.html";
} else {

    const student = JSON.parse(studentData);

    // Update welcome heading
    const welcomeHeading = document.querySelector(".welcome h1");

    if (welcomeHeading) {
        welcomeHeading.textContent = "Welcome, " + student.name + " 👋";
    }

    // Update roll number, branch and semester
    const studentMeta = document.querySelector(".welcome .meta");

    if (studentMeta) {
        studentMeta.textContent =
            "Roll No: " + student.roll +
            " | Branch: " + student.branch +
            " | Semester: " + student.semester;
    }

    // Update name in top navigation
    const userName = document.querySelector(".user-name");

    if (userName) {
        userName.innerHTML =
            student.name + "<br><small>Roll No. " +
            student.roll + "</small>";
    }

    // Update Personal Information section
    const infoRows = document.querySelectorAll(".info-row");

    const details = [
        student.name,
        student.roll,
        student.branch,
        student.semester
    ];

    for (let i = 0; i < details.length; i++) {

        if (infoRows[i]) {

            const value = infoRows[i].querySelector("span:last-child");

            if (value) {
                value.textContent = details[i];
            }
        }
    }

}

// Logout
const logoutLink = document.querySelector(
    '.sidebar a[href="index.html"]'
);

if (logoutLink) {

    logoutLink.addEventListener("click", function(event) {

        event.preventDefault();

        if (confirm("Are you sure you want to logout?")) {

            sessionStorage.removeItem("loggedInStudent");

            window.location.href = "login.html";
        }

    });
}