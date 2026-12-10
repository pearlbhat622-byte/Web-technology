
// Admission Form Validation

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const dob = document.getElementById("dob").value;
        const mobile = document.getElementById("mobile").value.trim();
        const course = document.getElementById("course").value;
        const address = document.getElementById("address").value.trim();

        const message = document.getElementById("admissionMessage");

        message.style.color = "red";

        if (
            name === "" ||
            email === "" ||
            dob === "" ||
            mobile === "" ||
            course === "" ||
            address === ""
        ) {
            message.textContent = "Please fill in all the fields.";
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Please enter a valid email address.";
            return;
        }

        // Mobile number validation
        const mobilePattern = /^[0-9]{10}$/;

        if (!mobilePattern.test(mobile)) {
            message.textContent =
                "Mobile number must contain exactly 10 digits.";
            return;
        }

        // Successful submission
        message.style.color = "green";
        message.textContent = "Admission form submitted successfully!";

        window.location.href = "submit.html";

    });

    // Reset button clears the message
    admissionForm.addEventListener("reset", function () {

        document.getElementById("admissionMessage").textContent = "";

    });
}
