<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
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
    // Fetch all cars
    $result = $conn->query("SELECT id, name, year, location, seats, transmission, fuel, price, rating, type, status, image, created_at FROM cars ORDER BY created_at DESC");
    $cars = $result->fetch_all(MYSQLI_ASSOC);
    echo json_encode(["status" => "success", "data" => $cars]);
} elseif ($method === 'POST') {
    if (isset($_POST['action']) && $_POST['action'] === 'update') {
        // Update car
        $imagePath = '';
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = '../public/uploads/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }
            $imageName = uniqid() . '_' . basename($_FILES['image']['name']);
            $imagePath = 'public/uploads/' . $imageName;
            move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $imageName);
        }

        $data = $_POST;
        if (!isset($data['id'])) {
            echo json_encode(["status" => "error", "message" => "Car ID is required"]);
            exit();
        }
        $required = ['name', 'year', 'location', 'seats', 'transmission', 'fuel', 'price', 'rating', 'type'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || trim($data[$field]) === '') {
                echo json_encode(["status" => "error", "message" => ucfirst($field) . " is required and cannot be empty"]);
                exit();
            }
        }
        $price = (float) $data['price'];
        $rating = (float) $data['rating'];
        $year = (int) $data['year'];
        $seats = (int) $data['seats'];
        $id = (int) $data['id'];
        $image = $imagePath ?: ($data['image'] ?? '');
        $stmt = $conn->prepare("UPDATE cars SET name=?, year=?, location=?, seats=?, transmission=?, fuel=?, price=?, rating=?, type=?, status=?, image=? WHERE id=?");
        $stmt->bind_param("sisissddsssi", $data['name'], $year, $data['location'], $seats, $data['transmission'], $data['fuel'], $price, $rating, $data['type'], $data['status'], $image, $id);
        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Car updated successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Failed to update car: " . $stmt->error]);
        }
        $stmt->close();
    } else {
        // Add new car
        $imagePath = '';
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = '../public/uploads/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }
            $imageName = uniqid() . '_' . basename($_FILES['image']['name']);
            $imagePath = 'public/uploads/' . $imageName;
            move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $imageName);
        }

        $data = $_POST;
        // If $_POST is empty, try to parse raw input
        if (empty($data)) {
            parse_str(file_get_contents('php://input'), $data);
        }
        // Debug: log received data
        error_log("Received POST data: " . print_r($data, true));
        $required = ['name', 'year', 'location', 'seats', 'transmission', 'fuel', 'price', 'rating', 'type'];
        foreach ($required as $field) {
            if (!isset($data[$field])) {
                echo json_encode(["status" => "error", "message" => ucfirst($field) . " is required"]);
                exit();
            }
        }
        $price = (float) $data['price'];
        $rating = (float) $data['rating'];
        $year = (int) $data['year'];
        $seats = (int) $data['seats'];
        $stmt = $conn->prepare("INSERT INTO cars (name, year, location, seats, transmission, fuel, price, rating, type, status, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        if (!$stmt) {
            echo json_encode(["status" => "error", "message" => "Prepare failed: " . $conn->error]);
            exit();
        }
        $stmt->bind_param("sisissddsss", $data['name'], $year, $data['location'], $seats, $data['transmission'], $data['fuel'], $price, $rating, $data['type'], 'Available', $imagePath);
        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Car added successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Failed to add car"]);
        }
        $stmt->close();
    }
} elseif ($method === 'PUT') {
    // Update car
    $imagePath = '';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = '../public/uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
            $imageName = uniqid() . '_' . basename($_FILES['image']['name']);
            $imagePath = 'public/uploads/' . $imageName;
        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $imageName);
    }

    parse_str(file_get_contents('php://input'), $data);
    if (!isset($data['id'])) {
        echo json_encode(["status" => "error", "message" => "Car ID is required"]);
        exit();
    }
    $price = (float) $data['price'];
    $rating = (float) $data['rating'];
    $year = (int) $data['year'];
    $seats = (int) $data['seats'];
    $id = (int) $data['id'];
    $stmt = $conn->prepare("UPDATE cars SET name=?, year=?, location=?, seats=?, transmission=?, fuel=?, price=?, rating=?, type=?, status=?, image=? WHERE id=?");
    $stmt->bind_param("sisissddsssi", $data['name'], $year, $data['location'], $seats, $data['transmission'], $data['fuel'], $price, $rating, $data['type'], $data['status'], $imagePath ?: ($data['image'] ?? ''), $id);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Car updated successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update car"]);
    }
    $stmt->close();
} elseif ($method === 'DELETE') {
    // Delete car
    if (!isset($_GET['id'])) {
        echo json_encode(["status" => "error", "message" => "Car ID is required"]);
        exit();
    }
    $id = intval($_GET['id']);
    // First, delete related bookings
    $stmt = $conn->prepare("DELETE FROM bookings WHERE car_id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $stmt->close();
    // Then delete the car
    $stmt = $conn->prepare("DELETE FROM cars WHERE id = ?");
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Car deleted successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to delete car: " . $stmt->error]);
    }
    $stmt->close();
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
}

$conn->close();
?>
