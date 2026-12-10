// ===================================
// STUDENT REGISTRATION SYSTEM
// ===================================

const STORAGE_KEY = "gcetStudents";

const registerForm = document.getElementById("registerForm");

const passwordInput = document.getElementById("password");

const confirmPasswordInput =
    document.getElementById("confirmPassword");

const strengthMessage =
    document.getElementById("strengthMessage");

const registerMessage =
    document.getElementById("registerMessage");


// ===================================
// PASSWORD STRENGTH CHECKER
// ===================================

passwordInput.addEventListener("input", function () {

    const password = passwordInput.value;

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
// REGISTRATION
// ===================================

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const roll = document.getElementById("roll").value.trim();

    const email = document.getElementById("email").value.trim().toLowerCase();

    const phone = document.getElementById("phone").value.trim();

    const branch = document.getElementById("branch").value;

    const semester = document.getElementById("semester").value;

    const gender = document.getElementById("gender").value;

    const password = passwordInput.value;

    const confirmPassword = confirmPasswordInput.value;


    // EMAIL VALIDATION

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showMessage("Please enter a valid email address.", "red");
        return;

    }


    // MOBILE VALIDATION

    if (!/^\d{10}$/.test(phone)) {

        showMessage("Enter a valid 10-digit mobile number.", "red");
        return;

    }


    // PASSWORD MATCHING

    if (password !== confirmPassword) {

        showMessage("Passwords do not match.", "red");
        return;

    }


    // PASSWORD STRENGTH

    const strongPassword =
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[^A-Za-z0-9]/.test(password);

    if (!strongPassword) {

        showMessage(
            "Please create a strong password (8+ characters, uppercase, number and special character).",
            "red"
        );

        return;

    }


    // GET EXISTING STUDENTS

    let students = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];


    // CHECK DUPLICATES

    const duplicate = students.find(function (student) {

        return (
            student.email.toLowerCase() === email ||
            student.roll.toLowerCase() === roll.toLowerCase()
        );

    });

    if (duplicate) {

        showMessage(
            "Email or Roll Number is already registered.",
            "red"
        );

        return;

    }


    // CREATE STUDENT OBJECT

    const newStudent = {

        name: name,
        roll: roll,
        email: email,
        phone: phone,
        branch: branch,
        semester: semester,
        gender: gender,

        password: password,

        dob: "Not provided",
        address: "Not provided",
        bloodGroup: "Not provided",

        courses: [],
        marks: []

    };


    // SAVE STUDENT

    students.push(newStudent);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );


    // SUCCESS MESSAGE

    showMessage(
        "Registration successful! Redirecting to login...",
        "green"
    );

    registerForm.reset();

    strengthMessage.textContent = "";

    setTimeout(function () {

        window.location.href = "login.html";

    }, 1500);

});


// ===================================
// MESSAGE FUNCTION
// ===================================

function showMessage(message, color) {

    registerMessage.textContent = message;

    registerMessage.style.color = color;

}