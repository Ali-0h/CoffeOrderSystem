<?php
$conn = new mysqli("localhost", "root", "", "coffee_ordering_system");
if ($conn->connect_error) {
  http_response_code(500);
  exit("DB Error");
}
?>
