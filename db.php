<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "coffee_ordering_system";
$port = 3306; // change to 3307 if you changed it earlier

$conn = new mysqli($host, $user, $pass, $db, $port);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}
?>
