
<?php
session_start();
include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);
$user = $data['user'];
$pass = md5($data['pass']);

$q = $conn->query("SELECT * FROM admins WHERE username='$user' AND password='$pass'");
if ($q->num_rows === 1) {
	$_SESSION['admin'] = true;
	echo "OK";
} else {
	echo "FAIL";
}
