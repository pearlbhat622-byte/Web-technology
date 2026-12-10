const studentData = sessionStorage.getItem("loggedInStudent");

if (!studentData) {
    window.location.href = "login.html";
} else {

    const student = JSON.parse(studentData);

    // Set avatar according to registered gender
const profileAvatar = document.getElementById("profileAvatar");

if (profileAvatar) {
    const gender = (student.gender || "").toLowerCase();

    profileAvatar.textContent =
        gender === "male" ? "👨🏻" :
        gender === "female" ? "👩🏻" : "👤";
}

    document.getElementById("headerName").textContent = student.name;
    document.getElementById("headerRoll").textContent = student.roll;

    document.getElementById("profileName").textContent = student.name;
    document.getElementById("profileRoll").textContent = student.roll;
    document.getElementById("profileBranch").textContent = student.branch;

    document.getElementById("fullName").textContent = student.name;
    document.getElementById("rollNumber").textContent = student.roll;
    document.getElementById("branch").textContent = student.branch;
    document.getElementById("semester").textContent = student.semester;

    document.getElementById("dob").textContent = student.dob;
    document.getElementById("email").textContent = student.email;
    document.getElementById("phone").textContent = student.phone;
    document.getElementById("address").textContent = student.address;
    document.getElementById("bloodGroup").textContent = student.bloodGroup;
}