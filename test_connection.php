<?php

require_once "db_connect.php";

echo "Connected database: ";

$result = $conn->query("SELECT DATABASE()");
$row = $result->fetch_row();

echo $row[0];

echo "<br><br>Admissions records: ";

$result = $conn->query("SELECT COUNT(*) AS total FROM admissions");
$row = $result->fetch_assoc();

echo $row["total"];

?>