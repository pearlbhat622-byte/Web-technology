const students = [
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


const loginButton = document.getElementById("loginBtn");

loginButton.addEventListener("click", function () {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    message.textContent = "";
    message.style.color = "red";

    if (username === "" || password === "") {
        message.textContent = "Please enter both fields!";
        return;
    }

    const matchedStudent = students.find(function (s) {
        return s.roll === username && s.password === password;
    });

    if (matchedStudent) {

        const loggedInStudent = {
            roll: matchedStudent.roll,
            name: matchedStudent.name,
            branch: matchedStudent.branch,
            semester: matchedStudent.semester,
            email: matchedStudent.email,
            phone: matchedStudent.phone,
            dob: matchedStudent.dob,
            address: matchedStudent.address,
            bloodGroup: matchedStudent.bloodGroup,
            courses: matchedStudent.courses,
            marks: matchedStudent.marks
        };

        sessionStorage.setItem(
            "loggedInStudent",
            JSON.stringify(loggedInStudent)
        );

        window.location.href = "dashboard.html";

    } else {
        message.textContent = "Invalid username or password!";
    }

});