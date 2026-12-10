// ===================================
// FORGOT PASSWORD SYSTEM
// ===================================

const resetForm = document.getElementById("resetForm");

const STORAGE_KEY = "gcetStudents";

resetForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const identifier = document
        .getElementById("identifier")
        .value.trim()
        .toLowerCase();

    const newPassword = document
        .getElementById("newPassword")
        .value;

    const confirmPassword = document
        .getElementById("confirmPassword")
        .value;

    const message = document.getElementById("resetMessage");


    // LOAD STUDENTS

    let students = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];


    // FIND STUDENT

    const student = students.find(function(s) {

        return (
            s.roll.toLowerCase() === identifier ||
            s.email.toLowerCase() === identifier
        );

    });


    // CHECK STUDENT

    if (!student) {

        showMessage(
            "No student account found!",
            "red"
        );

        return;

    }


    // CHECK PASSWORD LENGTH AND STRENGTH

    const strongPassword =
        newPassword.length >= 8 &&
        /[A-Z]/.test(newPassword) &&
        /[0-9]/.test(newPassword) &&
        /[^A-Za-z0-9]/.test(newPassword);

    if (!strongPassword) {

        showMessage(
            "Password must contain 8 characters, an uppercase letter, a number and a special character.",
            "red"
        );

        return;

    }


    // CHECK PASSWORD MATCH

    if (newPassword !== confirmPassword) {

        showMessage(
            "Passwords do not match!",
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
        "Password reset successful! Redirecting...",
        "green"
    );

    resetForm.reset();

    setTimeout(function() {

        window.location.href = "login.html";

    }, 1500);

});


// ===================================
// MESSAGE FUNCTION
// ===================================

function showMessage(text, color) {

    const message = document.getElementById("resetMessage");

    message.textContent = text;

    message.style.color = color;

}