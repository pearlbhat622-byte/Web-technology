const studentData = sessionStorage.getItem("loggedInStudent");

// Protect the courses page
if (!studentData) {
    window.location.href = "login.html";
} else {
    const student = JSON.parse(studentData);

    // Display logged-in student details
    document.getElementById("courseStudentName").textContent =
        student.name;

    document.getElementById("courseStudentRoll").textContent =
        student.roll;
    // Display avatar according to registered gender
const avatar = document.getElementById("courseAvatar");

if (student.gender) {
    const gender = student.gender.toLowerCase();

    if (gender === "male") {
        avatar.textContent = "👨🏻";
    } else if (gender === "female") {
        avatar.textContent = "👩🏻";
    } else {
        avatar.textContent = "👤";
    }
}
}
