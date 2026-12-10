<?php

// Database configuration

$host = "localhost";
$username = "root";
$password = "";
$database = "college_db";
$port = 3306;


// Create database connection
$conn = new mysqli($host, $username, $password, $database, $port);


// Check connection

if ($conn->connect_error) {

    die("Database Connection Failed: " . $conn->connect_error);

}


// Set character encoding

$conn->set_charset("utf8mb4");

?>