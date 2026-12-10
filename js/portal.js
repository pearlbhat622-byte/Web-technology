// ===================================
// STUDENT DASHBOARD
// ===================================

// GET LOGGED-IN STUDENT

const studentData = sessionStorage.getItem("loggedInStudent");

// CHECK LOGIN SESSION

if (!studentData) {

    window.location.href = "login.html";

} else {

    const student = JSON.parse(studentData);
    // Set avatar according to registered gender
const dashboardAvatar = document.getElementById("dashboardAvatar");

if (dashboardAvatar) {
    const gender = (student.gender || "").toLowerCase();

    dashboardAvatar.textContent =
        gender === "male" ? "👨🏻" :
        gender === "female" ? "👩🏻" : "👤";
}


    // WELCOME HEADING

    document.getElementById("welcomeHeading").innerHTML =
        `Welcome, ${student.name} <span class="wave">👋</span>`;


    // TOP NAVIGATION

    document.getElementById("dashboardUserName").innerHTML =
        `${student.name}<br><small>Roll No. ${student.roll}</small>`;


    // STUDENT DETAILS

    document.getElementById("studentMeta").textContent =
        `Roll No: ${student.roll} | Branch: ${student.branch} | Semester: ${student.semester}`;


    // PERSONAL INFORMATION

    document.getElementById("studentName").textContent =
        student.name;

    document.getElementById("studentRoll").textContent =
        student.roll;

    document.getElementById("studentBranch").textContent =
        student.branch;

    document.getElementById("studentSemester").textContent =
        student.semester;

    document.getElementById("studentEmail").textContent =
        student.email;

    document.getElementById("studentPhone").textContent =
        student.phone;

}


// ===================================
// LOGOUT
// ===================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function(event) {

        event.preventDefault();

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            sessionStorage.removeItem("loggedInStudent");

            window.location.href = "login.html";

        }

    });

}