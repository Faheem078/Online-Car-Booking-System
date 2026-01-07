<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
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

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Fetch all bookings with user details
    $result = $conn->query("SELECT b.id, b.user_id, b.car_id, b.start_date, b.end_date, b.total_price, b.status, b.created_at, u.first_name, u.last_name, u.email FROM bookings b JOIN users u ON b.user_id = u.id ORDER BY b.created_at DESC");
    $bookings = $result->fetch_all(MYSQLI_ASSOC);
    echo json_encode(["status" => "success", "data" => $bookings]);
} elseif ($method === 'PUT') {
    // Update booking status
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['id']) || !isset($data['status'])) {
        echo json_encode(["status" => "error", "message" => "Booking ID and status are required"]);
        exit();
    }
    $allowedStatuses = ['pending', 'confirmed', 'cancelled'];
    if (!in_array($data['status'], $allowedStatuses)) {
        echo json_encode(["status" => "error", "message" => "Invalid status"]);
        exit();
    }
    $stmt = $conn->prepare("UPDATE bookings SET status=? WHERE id=?");
    $stmt->bind_param("si", $data['status'], $data['id']);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Booking status updated successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update booking status"]);
    }
    $stmt->close();
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
}

$conn->close();
?>
