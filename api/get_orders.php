<?php
session_start();
include "../config/db.php";
if (!isset($_SESSION['admin'])) exit;

$result = $conn->query("SELECT * FROM orders ORDER BY id DESC");
$orders = [];
while ($row = $result->fetch_assoc()) {
	$orders[] = $row;
}
echo json_encode($orders);
