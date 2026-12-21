<?php
declare(strict_types=1);

session_start();

require_once "db_connect.php";

// CSRF protection
if (empty($_SESSION["csrf_token"])) {
    $_SESSION["csrf_token"] = bin2hex(random_bytes(32));
}

function clean($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

$message = "";
$editStudent = null;

// ADD, UPDATE AND DELETE
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    if (
        !isset($_POST["csrf_token"]) ||
        !hash_equals($_SESSION["csrf_token"], $_POST["csrf_token"])
    ) {
        die("Invalid security token.");
    }

    $action = $_POST["action"] ?? "";

    if ($action === "delete") {

        $id = (int)$_POST["id"];

        $stmt = $conn->prepare("DELETE FROM students WHERE id=?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $stmt->close();

        header("Location: students.php?msg=deleted");
        exit();

    } else {

        $name = trim($_POST["name"] ?? "");
        $email = trim($_POST["email"] ?? "");
        $course = trim($_POST["course"] ?? "");

        if (
            $name === "" ||
            !filter_var($email, FILTER_VALIDATE_EMAIL) ||
            $course === ""
        ) {
            die("Please enter valid student details.");
        }

        if ($action === "add") {

            $stmt = $conn->prepare(
                "INSERT INTO students (name, email, course)
                 VALUES (?, ?, ?)"
            );

            $stmt->bind_param("sss", $name, $email, $course);
            $stmt->execute();
            $stmt->close();

            header("Location: students.php?msg=added");
            exit();

        } elseif ($action === "update") {

            $id = (int)$_POST["id"];

            $stmt = $conn->prepare(
                "UPDATE students
                 SET name=?, email=?, course=?
                 WHERE id=?"
            );

            $stmt->bind_param("sssi", $name, $email, $course, $id);
            $stmt->execute();
            $stmt->close();

            header("Location: students.php?msg=updated");
            exit();
        }
    }
}

// READ
$result = $conn->query("SELECT * FROM students ORDER BY id DESC");

// GET STUDENT FOR EDITING
if (isset($_GET["edit"])) {

    $id = (int)$_GET["edit"];

    $stmt = $conn->prepare("SELECT * FROM students WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    $editStudent = $stmt->get_result()->fetch_assoc();
    $stmt->close();
}

$messages = [
    "added" => "Student added successfully!",
    "updated" => "Student updated successfully!",
    "deleted" => "Student deleted successfully!"
];

$notice = $messages[$_GET["msg"] ?? ""] ?? "";

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Student Management</title>

    <link rel="stylesheet" href="style.css">

    <style>
        .student-container {
            max-width: 1000px;
            margin: 40px auto;
            padding: 25px;
        }

        .student-form {
            display: grid;
            gap: 15px;
            margin-bottom: 35px;
        }

        .student-form input,
        .student-form select {
            padding: 12px;
            width: 100%;
            box-sizing: border-box;
        }

        .student-form button,
        .action-btn {
            padding: 10px 18px;
            cursor: pointer;
        }

        .student-table {
            width: 100%;
            border-collapse: collapse;
        }

        .student-table th,
        .student-table td {
            padding: 12px;
            border: 1px solid #ccc;
            text-align: left;
        }

        .success {
            color: green;
            margin-bottom: 15px;
        }

        .delete-form {
            display: inline;
        }
        /* Action Buttons */

.action-buttons {
    white-space: nowrap;
}

.action-btn {
    display: inline-block;
    padding: 10px 18px;
    border: none;
    border-radius: 6px;
    text-decoration: none;
    font-size: 14px;
    cursor: pointer;
    margin-right: 6px;
}

.edit-btn {
    background: #263b32;
    color: white;
}

.edit-btn:hover {
    background: #3d5949;
    color: white;
}

.delete-btn {
    background: #a94442;
    color: white;
}

.delete-btn:hover {
    background: #873633;
}

/* Remove default form styling from delete form */

.student-table .delete-form {
    display: inline-flex;
    margin: 0;
    padding: 0;
    background: transparent;
    box-shadow: none;
    border: none;
}

/* Back to Home */

.home-btn {
    display: inline-block;
    margin-top: 25px;
    padding: 12px 22px;
    background: #263b32;
    color: white;
    text-decoration: none;
    border-radius: 6px;
    transition: 0.3s;
}

.home-btn:hover {
    background: #3d5949;
    color: white;
}
    </style>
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

            <a href="students.php">Students</a>

            <a href="gallery.html">Photo Gallery</a>

            <a href="admission.php">Admission</a>

            <a href="login.html" class="login-btn">
                Student Login
            </a>

            <button id="themeToggle" class="theme-toggle">
                🌙 Dark Mode
            </button>

        </div>

    </nav>
</header>

<div class="student-container">

    <h1>Student Management System</h1>

    <h2>
        <?= $editStudent ? "Update Student" : "Add Student" ?>
    </h2>

    <?php if ($notice): ?>
        <p class="success"><?= clean($notice) ?></p>
    <?php endif; ?>

    <form method="POST" class="student-form">

        <input type="hidden" name="csrf_token"
               value="<?= clean($_SESSION["csrf_token"]) ?>">

        <input type="hidden" name="id"
               value="<?= clean($editStudent["id"] ?? "") ?>">

        <input type="text" name="name"
               placeholder="Student Name"
               value="<?= clean($editStudent["name"] ?? "") ?>"
               required>

        <input type="email" name="email"
               placeholder="Email Address"
               value="<?= clean($editStudent["email"] ?? "") ?>"
               required>

        <select name="course" required>

            <option value="">Select Course</option>

            <?php
            $courses = [
                "B.Tech Computer Science",
                "B.Tech Electronics",
                "B.Tech Mechanical",
                "B.Tech Civil"
            ];

            foreach ($courses as $course):
            ?>

                <option value="<?= clean($course) ?>"
                    <?= ($editStudent["course"] ?? "") === $course
                        ? "selected" : "" ?>>

                    <?= clean($course) ?>

                </option>

            <?php endforeach; ?>

        </select>

        <?php if ($editStudent): ?>

            <button type="submit" name="action" value="update">
                Update Student
            </button>

            <a href="students.php">Cancel</a>

        <?php else: ?>

            <button type="submit" name="action" value="add">
                Add Student
            </button>

        <?php endif; ?>

    </form>


    <h2>Student Records</h2>

    <table class="student-table">

        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
        </tr>

        <?php while ($row = $result->fetch_assoc()): ?>

            <tr>

                <td><?= clean($row["id"]) ?></td>

                <td><?= clean($row["name"]) ?></td>

                <td><?= clean($row["email"]) ?></td>

                <td><?= clean($row["course"]) ?></td>

                <td>

                    <td class="action-buttons">

    <a class="action-btn edit-btn"
       href="students.php?edit=<?= (int)$row["id"] ?>">
        Edit
    </a>

    <form method="POST" class="delete-form">

        <input type="hidden" name="csrf_token"
               value="<?= clean($_SESSION["csrf_token"]) ?>">

        <input type="hidden" name="id"
               value="<?= (int)$row["id"] ?>">

        <button type="submit"
                name="action"
                value="delete"
                class="action-btn delete-btn"
                onclick="return confirm('Delete this student?')">
            Delete
        </button>

    </form>

</td>
</td>

            </tr>

        <?php endwhile; ?>

    </table>

    <br>

  <a href="index.html" class="home-btn">
    ← Back to Home
</a>

</div>

</body>
</html>