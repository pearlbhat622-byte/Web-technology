<?php

declare(strict_types=1);

session_start();

if (empty($_SESSION["csrf_token"])) {
    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));
}

$admissionError = $_SESSION["admission_error"] ?? "";
$oldInput = is_array($_SESSION["admission_old"] ?? null)
    ? $_SESSION["admission_old"]
    : [];

unset($_SESSION["admission_error"], $_SESSION["admission_old"]);

function escapeHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, "UTF-8");
}

$oldName = escapeHtml((string) ($oldInput["student_name"] ?? ""));
$oldEmail = escapeHtml((string) ($oldInput["email"] ?? ""));
$oldDob = escapeHtml((string) ($oldInput["dob"] ?? ""));
$oldMobile = escapeHtml((string) ($oldInput["mobile"] ?? ""));
$oldCourse = (string) ($oldInput["course"] ?? "");
$oldAddress = escapeHtml((string) ($oldInput["address"] ?? ""));

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Government College of Engineering and Technology - Admission</title>

    <link rel="stylesheet" href="style.css">

    <script src="js/validation.js" defer></script>
    <script src="js/theme.js" defer></script>

</head>

<body>

    <!-- HEADER -->

    <header>

        <nav class="navbar">

            <div class="logo">

                <img src="images/logo.png" alt="College Logo">

                <h2>
                    Government College of Engineering and Technology, Jammu
                </h2>

            </div>

            <div class="nav-links">

                <a href="index.html">Home</a>

                <a href="about.html">About</a>

                <a href="faculty.html">Faculty</a>

                <a href="students.html">Students</a>

                <a href="gallery.html">Photo Gallery</a>

                <a href="http://localhost/Web%20tech-2/admission.php">Admission</a>

                <a href="login.html" class="login-btn">
                    Student Login
                </a>

                <button id="themeToggle" class="theme-toggle">
                    🌙 Dark Mode
                </button>

            </div>

        </nav>

    </header>


    <!-- ADMISSION FORM -->

    <section class="section">

        <h1>Student Admission Form</h1>

       <form
    id="admissionForm"
    action="process_admission.php"
    method="POST"
    novalidate
>

            <input
                type="hidden"
                name="csrf_token"
                value="<?= escapeHtml($_SESSION["csrf_token"]) ?>"
            >

            <!-- FULL NAME -->

            <label for="name">Full Name</label>

            <input
                type="text"
                id="name"
                name="student_name"
                placeholder="Enter your name"
                maxlength="120"
                value="<?= $oldName ?>"
                required
            >


            <!-- EMAIL -->

            <label for="email">Email</label>

            <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                maxlength="150"
                value="<?= $oldEmail ?>"
                required
            >


            <!-- DATE OF BIRTH -->

            <label for="dob">Date of Birth</label>

            <input
                type="date"
                id="dob"
                name="dob"
                value="<?= $oldDob ?>"
                required
            >


            <!-- MOBILE NUMBER -->

            <label for="mobile">Mobile Number</label>

            <input
                type="tel"
                id="mobile"
                name="mobile"
                placeholder="Enter mobile number"
                maxlength="10"
                value="<?= $oldMobile ?>"
                required
            >


            <!-- COURSE -->

            <label for="course">Course</label>

            <select
                id="course"
                name="course"
                required
            >

                <option value="">Select Course</option>

                <option value="B.Tech Computer Science"<?= $oldCourse === "B.Tech Computer Science" ? " selected" : "" ?>>
                    B.Tech Computer Science
                </option>

                <option value="B.Tech Electronics"<?= $oldCourse === "B.Tech Electronics" ? " selected" : "" ?>>
                    B.Tech Electronics
                </option>

                <option value="B.Tech Mechanical"<?= $oldCourse === "B.Tech Mechanical" ? " selected" : "" ?>>
                    B.Tech Mechanical
                </option>

                <option value="B.Tech Civil"<?= $oldCourse === "B.Tech Civil" ? " selected" : "" ?>>
                    B.Tech Civil
                </option>

            </select>


            <!-- ADDRESS -->

            <label for="address">Address</label>

            <textarea
                id="address"
                name="address"
                rows="5"
                maxlength="500"
                placeholder="Enter your address"
                required
            ><?= $oldAddress ?></textarea>


            <!-- VALIDATION MESSAGE -->

            <p id="admissionMessage" style="color: red;"><?= escapeHtml((string) $admissionError) ?></p>


            <!-- BUTTONS -->

            <div class="form-buttons">

                <button>
                    Save
                </button>

                <button type="reset">
                    Reset
                </button>

            </div>

        </form>

    </section>


    <!-- FOOTER -->

    <footer>

        <p>
            © 2026 Government College of Engineering and Technology, Jammu.
            All Rights Reserved.
        </p>

    </footer>

</body>

</html>