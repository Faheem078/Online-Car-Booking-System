<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Test script for car management endpoints

$baseUrl = 'http://localhost/car%20rental/backend/admin_cars.php';

echo "Starting Car Management Testing...\n\n";

// Test 1: Database connection
echo "Test 1: Database Connection\n";
$conn = new mysqli("localhost", "root", "", "car_rental");
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
} else {
    echo "✓ Database connected successfully\n\n";
}

// Test 2: Fetch cars (GET)
echo "Test 2: Fetch Cars (GET)\n";
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $baseUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
$result = json_decode($response, true);
if ($result['status'] === 'success') {
    echo "✓ Fetched " . count($result['data']) . " cars\n";
    $cars = $result['data'];
} else {
    echo "✗ Failed to fetch cars: " . $result['message'] . "\n";
}
curl_close($ch);
echo "\n";

// Test 3: Add a new car (POST)
echo "Test 3: Add New Car (POST)\n";
$testCar = [
    'name' => 'Test Car',
    'year' => 2023,
    'location' => 'Test City',
    'seats' => 5,
    'transmission' => 'Automatic',
    'fuel' => 'Petrol',
    'price' => 50.00,
    'rating' => 4.5,
    'type' => 'Sedan',
    'status' => 'Available'
];

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $baseUrl);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($testCar));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
$result = json_decode($response, true);
if ($result['status'] === 'success') {
    echo "✓ Car added successfully\n";
} else {
    echo "✗ Failed to add car: " . $result['message'] . "\n";
}
curl_close($ch);
echo "\n";

// Test 4: Update the car (POST with action=update)
echo "Test 4: Update Car (POST)\n";
// First, get the latest cars to find the test car
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $baseUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
$result = json_decode($response, true);
$testCarData = null;
foreach ($result['data'] as $car) {
    if ($car['name'] === 'Test Car') {
        $testCarData = $car;
        break;
    }
}
curl_close($ch);

if ($testCarData) {
    $updateData = $testCar;
    $updateData['id'] = $testCarData['id'];
    $updateData['action'] = 'update';
    $updateData['price'] = 60.00; // Update price

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $baseUrl);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($updateData));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    if (curl_errno($ch)) {
        echo "✗ Curl error: " . curl_error($ch) . "\n";
    } else {
        echo "Raw response: " . $response . "\n";
        $result = json_decode($response, true);
        if ($result && isset($result['status'])) {
            if ($result['status'] === 'success') {
                echo "✓ Car updated successfully\n";
            } else {
                echo "✗ Failed to update car: " . ($result['message'] ?? 'Unknown error') . "\n";
            }
        } else {
            echo "✗ Invalid JSON response\n";
        }
    }
    curl_close($ch);
} else {
    echo "✗ Test car not found for update\n";
}
echo "\n";

// Test 5: Delete the test car (DELETE)
echo "Test 5: Delete Car (DELETE)\n";
if ($testCarData) {
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $baseUrl . '?id=' . $testCarData['id']);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    $result = json_decode($response, true);
    if ($result['status'] === 'success') {
        echo "✓ Car deleted successfully\n";
    } else {
        echo "✗ Failed to delete car: " . $result['message'] . "\n";
    }
    curl_close($ch);
} else {
    echo "✗ Test car not found for deletion\n";
}
echo "\n";

// Test 6: Verify image paths (from fetch)
echo "Test 6: Verify Image Display\n";
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $baseUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
$result = json_decode($response, true);
if ($result['status'] === 'success') {
    foreach ($result['data'] as $car) {
        if (!empty($car['image'])) {
            // Check both possible locations: public/assets/ and src/assets/
            $publicPath = __DIR__ . '/../public/' . $car['image'];
            $srcPath = __DIR__ . '/../src/' . $car['image'];
            if (file_exists($publicPath) || file_exists($srcPath)) {
                echo "✓ Image exists for car: " . $car['name'] . " (" . $car['image'] . ")\n";
            } else {
                echo "✗ Image missing for car: " . $car['name'] . " (" . $car['image'] . ")\n";
            }
        }
    }
}
curl_close($ch);
echo "\n";

$conn->close();
echo "Testing completed.\n";
?>
