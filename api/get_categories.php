<?php
include "../config/db.php";

$result = $conn->query("SELECT * FROM categories");
$cats = [];

while ($row = $result->fetch_assoc()) {
  $cats[] = $row;
}

echo json_encode($cats);
