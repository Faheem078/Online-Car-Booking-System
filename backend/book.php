<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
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

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user_id = $_POST['user_id'];
    $car_id = $_POST['car_id'];
    $start_date = $_POST['start_date'];
    $end_date = $_POST['end_date'];
    $total_price = $_POST['total_price'];
    $first_name = $_POST['first_name'];
    $last_name = $_POST['last_name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];

    // Validate dates
    $start = strtotime($start_date);
    $end = strtotime($end_date);
    $today = strtotime(date('Y-m-d'));

    if ($start < $today) {
        echo json_encode(["status" => "error", "message" => "Start date cannot be in the past"]);
        exit();
    }

    if ($end <= $start) {
        echo json_encode(["status" => "error", "message" => "End date must be after start date"]);
        exit();
    }

    // Check if car is available for the selected dates
    $stmt = $conn->prepare("SELECT COUNT(*) as count FROM bookings WHERE car_id = ? AND status != 'cancelled' AND ((start_date <= ? AND end_date >= ?) OR (start_date <= ? AND end_date >= ?) OR (start_date >= ? AND end_date <= ?))");
    $stmt->bind_param("issssss", $car_id, $start_date, $start_date, $end_date, $end_date, $start_date, $end_date);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();

    if ($row['count'] > 0) {
        echo json_encode(["status" => "error", "message" => "Car is not available for the selected dates"]);
        $stmt->close();
        exit();
    }
    $stmt->close();

    // Insert booking
    $stmt = $conn->prepare("INSERT INTO bookings (user_id, car_id, start_date, end_date, total_price) VALUES (?, ?, ?, ?, ?)");
    if (!$stmt) {
        echo json_encode(["status" => "error", "message" => "Database query preparation failed"]);
        exit();
    }
    $stmt->bind_param("iissd", $user_id, $car_id, $start_date, $end_date, $total_price);

    if ($stmt->execute()) {
        $booking_id = $conn->insert_id;
        echo json_encode(["status" => "success", "message" => "Booking created successfully", "booking_id" => $booking_id]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error creating booking: " . $stmt->error]);
    }

    $stmt->close();
}

$conn->close();
?>
