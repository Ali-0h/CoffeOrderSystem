<?php
include "../config/db.php";
$cat = $_GET['category'] ?? null;
$sql = "SELECT * FROM products";
if ($cat) {
	$sql .= " WHERE category_id = $cat";
}
$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) {
	$data[] = $row;
}
echo json_encode($data);
