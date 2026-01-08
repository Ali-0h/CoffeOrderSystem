<?php
session_start();
include "../config/db.php";
if (!isset($_SESSION['admin'])) exit;

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'];
$name = $data['name'];
$price = $data['price'];
$image = $data['image'];
$cat = $data['category'];

if ($id) {
	$conn->query("
		UPDATE products
		SET name='$name', price='$price', image='$image', category_id='$cat'
		WHERE id=$id
	");
} else {
	$conn->query("
		INSERT INTO products (name, price, image, category_id)
		VALUES ('$name','$price','$image','$cat')
	");
}
