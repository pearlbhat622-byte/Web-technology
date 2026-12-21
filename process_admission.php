<?php
session_start();

if (
    !isset($_POST["csrf_token"], $_SESSION["csrf_token"]) ||
    !hash_equals($_SESSION["csrf_token"], $_POST["csrf_token"])
) {
    http_response_code(403);
    die("Invalid security token.");
}

// Display errors during development
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// Connect to database
require_once "db_connect.php";

// Accept POST requests only
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: admission.php");
    exit();
}

// Collect and sanitize form data
$name = trim($_POST["student_name"] ?? "");
$email = trim($_POST["email"] ?? "");
$dob = trim($_POST["dob"] ?? "");
$mobile = trim($_POST["mobile"] ?? "");
$course = trim($_POST["course"] ?? "");
$address = trim($_POST["address"] ?? "");

// Validate required fields
if (
    $name === "" ||
    $email === "" ||
    $dob === "" ||
    $mobile === "" ||
    $course === "" ||
    $address === ""
) {
    die("Error: All fields are required.");
}

// Validate student name
if (strlen($name) > 100) {
    die("Error: Student name is too long.");
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
    die("Error: Please enter a valid email address.");
}

// Validate date of birth
$date = DateTime::createFromFormat("!Y-m-d", $dob);

if (!$date || $date->format("Y-m-d") !== $dob) {
    die("Error: Please enter a valid date of birth.");
}

// Validate mobile number
if (!preg_match("/^[0-9]{10}$/", $mobile)) {
    die("Error: Mobile number must contain exactly 10 digits.");
}

// Validate course
$allowedCourses = [
    "B.Tech Computer Science",
    "B.Tech Electronics",
    "B.Tech Mechanical",
    "B.Tech Civil"
];

if (!in_array($course, $allowedCourses, true)) {
    die("Error: Invalid course selected.");
}

// Validate address
if (strlen($address) > 5000) {
    die("Error: Address is too long.");
}

try {

    // Prepare SQL query
    $sql = "INSERT INTO admissions
            (student_name, email, dob, mobile, course, address)
            VALUES (?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    // Bind form values
    $stmt->bind_param(
        "ssssss",
        $name,
        $email,
        $dob,
        $mobile,
        $course,
        $address
    );

    // Execute query
    $stmt->execute();

    // Close database resources
    $stmt->close();
    $conn->close();

    // Redirect after successful insertion
    header("Location: submit.html");
    exit();

} catch (mysqli_sql_exception $e) {

    error_log("Admission database error: " . $e->getMessage());

    http_response_code(500);
    die("Unable to save your application right now. Please try again later.");

}

?>