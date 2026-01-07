<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$conn = new mysqli('localhost', 'root', '', 'car_rental');

if ($conn->connect_error) {
    die(json_encode(['status' => 'error', 'message' => 'Connection failed: ' . $conn->connect_error]));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Fetch general reviews (car_id IS NULL)
    $sql = "SELECT r.id, r.rating, r.comment, r.created_at, u.first_name, u.last_name
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            WHERE r.car_id IS NULL
            ORDER BY r.created_at DESC";
    $result = $conn->query($sql);

    if ($result) {
        $reviews = [];
        while ($row = $result->fetch_assoc()) {
            $reviews[] = $row;
        }
        echo json_encode(['status' => 'success', 'data' => ['reviews' => $reviews]]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to fetch reviews']);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Add a new review
    $data = json_decode(file_get_contents('php://input'), true);
    $user_id = $data['user_id'] ?? null;
    $rating = $data['rating'] ?? null;
    $comment = $data['comment'] ?? null;

    if (!$user_id || !$rating || !$comment) {
        echo json_encode(['status' => 'error', 'message' => 'Missing required fields']);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO reviews (user_id, car_id, rating, comment) VALUES (?, NULL, ?, ?)");
    $stmt->bind_param("ids", $user_id, $rating, $comment);

    if ($stmt->execute()) {
        echo json_encode(['status' => 'success', 'message' => 'Review added successfully']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to add review']);
    }

    $stmt->close();
}

$conn->close();
?>
