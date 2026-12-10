// ===================================
// CHANGE PASSWORD SYSTEM
// ===================================

const STORAGE_KEY = "gcetStudents";

const session = JSON.parse(
    sessionStorage.getItem("loggedInStudent")
);

// ===================================
// CHECK LOGIN SESSION
// ===================================

if (!session) {

    alert("Please login first!");

    window.location.href = "login.html";

}


// ===================================
// PASSWORD STRENGTH
// ===================================

const newPasswordInput =
    document.getElementById("newPassword");

const strengthMessage =
    document.getElementById("strengthMessage");

newPasswordInput.addEventListener("input", function() {

    const password = newPasswordInput.value;

    let strength = 0;

    if (password.length >= 8) strength++;

    if (/[A-Z]/.test(password)) strength++;

    if (/[0-9]/.test(password)) strength++;

    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (password.length === 0) {

        strengthMessage.textContent = "";

    }

    else if (strength <= 1) {

        strengthMessage.textContent = "Weak Password";
        strengthMessage.style.color = "red";

    }

    else if (strength <= 2) {

        strengthMessage.textContent = "Medium Password";
        strengthMessage.style.color = "orange";

    }

    else {

        strengthMessage.textContent = "Strong Password";
        strengthMessage.style.color = "green";

    }

});


// ===================================
// CHANGE PASSWORD
// ===================================

const changePasswordForm =
    document.getElementById("changePasswordForm");

changePasswordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const currentPassword =
        document.getElementById("currentPassword").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message =
        document.getElementById("changeMessage");


    // GET STUDENT RECORDS

    let students = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];


    // FIND LOGGED-IN STUDENT

    const student = students.find(function(s) {

        return s.roll.toLowerCase() ===
            session.roll.toLowerCase();

    });


    if (!student) {

        showMessage("Student account not found!", "red");
        return;

    }


    // VERIFY CURRENT PASSWORD

    if (student.password !== currentPassword) {

        showMessage("Incorrect current password!", "red");
        return;

    }


    // CHECK NEW PASSWORD

    if (newPassword.length < 8 ||
        !/[A-Z]/.test(newPassword) ||
        !/[0-9]/.test(newPassword) ||
        !/[^A-Za-z0-9]/.test(newPassword)) {

        showMessage(
            "Password must contain 8 characters, an uppercase letter, a number and a special character.",
            "red"
        );

        return;

    }


    // CHECK PASSWORD MATCH

    if (newPassword !== confirmPassword) {

        showMessage("New passwords do not match!", "red");
        return;

    }


    // CHECK OLD AND NEW PASSWORD

    if (newPassword === currentPassword) {

        showMessage(
            "New password must be different from the current password.",
            "red"
        );

        return;

    }


    // UPDATE PASSWORD

    student.password = newPassword;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );


    // SUCCESS

    showMessage(
        "Password changed successfully!",
        "green"
    );

    changePasswordForm.reset();

    strengthMessage.textContent = "";

});


// ===================================
// MESSAGE FUNCTION
// ===================================

function showMessage(text, color) {

    const message =
        document.getElementById("changeMessage");

    message.textContent = text;

    message.style.color = color;

}