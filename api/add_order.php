<?php
include "../config/db.php";
$data = json_decode(file_get_contents("php://input"), true);

$conn->query("INSERT INTO orders (customer_name,email,phone,total)
VALUES ('{$data['name']}','{$data['email']}','{$data['phone']}',0)");

echo "ORD-" . time();
