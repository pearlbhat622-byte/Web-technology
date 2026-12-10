const demoStudents = [
    {
        roll: "2512013",
        password: "pearl123",
        name: "Pearl Bhat",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        email: "pearl@example.com",
        phone: "9876543210",
        dob: "03 December 2007",
        address: "Jammu, J&K",
        bloodGroup: "O+",
        courses: ["Data Structures", "Database Management", "Web Technology"],
        marks: [85, 90, 78]
    },

    {
        roll: "101",
        password: "riya123",
        name: "Riya Sharma",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        email: "riya@example.com",
        phone: "9876543211",
        dob: "Not provided",
        address: "Not provided",
        bloodGroup: "Not provided",
       courses: ["Data Structures", "Database Management", "Web Technology"],
        marks: [76, 82, 89]
    },

    {
        roll: "102",
        password: "priya123",
        name: "Priya Gupta",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        email: "priya@example.com",
        phone: "9876543212",
        dob: "Not provided",
        address: "Not provided",
        bloodGroup: "Not provided",
        courses: ["Data Structures", "Database Management", "Web Technology"],
        marks: [89, 45, 89]
    }
];


// ===================================
// STUDENT LOGIN SYSTEM
// ===================================

const STORAGE_KEY = "gcetStudents";

// Load registered students
let students = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
);

// Initialize existing demo accounts
if (!students) {
    students = demoStudents;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

// ===================================
// REMEMBER ME
// ===================================

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const rememberMe = document.getElementById("rememberMe");

const savedUsername = localStorage.getItem("rememberedUsername");

if (savedUsername) {
    usernameInput.value = savedUsername;
    rememberMe.checked = true;
}

// ===================================
// SHOW / HIDE PASSWORD
// ===================================

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "◉";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "◎";
    }

});

// ===================================
// LOGIN
// ===================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    const message = document.getElementById("loginMessage");

    message.textContent = "";

    if (username === "" || password === "") {

        message.textContent = "Please enter both fields!";
        message.style.color = "red";

        return;
    }

    // Find student using email or roll number

    const matchedStudent = students.find(function (student) {

        return (
            student.roll.toLowerCase() === username ||
            student.email.toLowerCase() === username
        ) && student.password === password;

    });

    if (matchedStudent) {

        // Remember username if selected

        if (rememberMe.checked) {

            localStorage.setItem(
                "rememberedUsername",
                usernameInput.value.trim()
            );

        } else {

            localStorage.removeItem("rememberedUsername");

        }

        // Store current session

        const loggedInStudent = { ...matchedStudent };

        delete loggedInStudent.password;

        sessionStorage.setItem(
            "loggedInStudent",
            JSON.stringify(loggedInStudent)
        );

        message.style.color = "green";
        message.textContent = "Login successful!";

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 700);

    } else {

        message.style.color = "red";
        message.textContent = "Invalid email/roll number or password!";

    }

});