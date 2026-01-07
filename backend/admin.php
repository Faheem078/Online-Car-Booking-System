<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "car_rental";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

$data = [];

// Fetch users
$result = $conn->query("SELECT id, first_name, last_name, email, created_at FROM users");
$data['users'] = $result->fetch_all(MYSQLI_ASSOC);

// Fetch bookings
$result = $conn->query("SELECT b.id, b.user_id, b.car_id, b.start_date, b.end_date, b.total_price, b.status, b.created_at, u.first_name, u.last_name, u.email FROM bookings b JOIN users u ON b.user_id = u.id");
$data['bookings'] = $result->fetch_all(MYSQLI_ASSOC);

// Fetch contacts
$result = $conn->query("SELECT id, name, email, message, created_at FROM contacts");
$data['contacts'] = $result->fetch_all(MYSQLI_ASSOC);

// Fetch cars
$result = $conn->query("SELECT id, name, year, location, seats, transmission, fuel, price, rating, type, status, image, created_at FROM cars");
$data['cars'] = $result->fetch_all(MYSQLI_ASSOC);

// Fetch brands
$result = $conn->query("SELECT id, name, created_at FROM brands");
$data['brands'] = $result->fetch_all(MYSQLI_ASSOC);

// Fetch reviews
$result = $conn->query("SELECT r.id, r.user_id, r.car_id, r.rating, r.comment, r.created_at, u.first_name, u.last_name, c.name AS car_name FROM reviews r JOIN users u ON r.user_id = u.id JOIN cars c ON r.car_id = c.id");
$data['reviews'] = $result->fetch_all(MYSQLI_ASSOC);

echo json_encode(["status" => "success", "data" => $data]);

$conn->close();
?>
