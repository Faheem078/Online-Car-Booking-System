-- Create database
CREATE DATABASE IF NOT EXISTS car_rental;

-- Use the database
USE car_rental;

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create cars table (assuming it doesn't exist yet)
CREATE TABLE IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    year INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    seats INT NOT NULL,
    transmission VARCHAR(50) NOT NULL,
    fuel VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    rating DECIMAL(3,1) NOT NULL,
    type VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'Available',
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    car_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (car_id) REFERENCES cars(id)
);

-- Create brands table
CREATE TABLE IF NOT EXISTS brands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    car_id INT NOT NULL,
    rating DECIMAL(3,1) NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (car_id) REFERENCES cars(id)
);

-- Insert sample cars
INSERT INTO cars (name, year, location, seats, transmission, fuel, price, rating, type, status, image) VALUES
('Toyota Camry', 2020, 'New York', 5, 'Automatic', 'Gasoline', 50.00, 4.5, 'Sedan', 'Available', 'assets/toyota.jpg'),
('BMW X5', 2021, 'Los Angeles', 5, 'Automatic', 'Diesel', 80.00, 4.7, 'SUV', 'Available', 'assets/bmw.jpg'),
('Ford Mustang', 2019, 'Chicago', 4, 'Manual', 'Gasoline', 70.00, 4.3, 'Sports', 'Available', 'assets/ford.jpg'),
('Audi A4', 2022, 'Miami', 5, 'Automatic', 'Gasoline', 65.00, 4.6, 'Sedan', 'Available', 'assets/audi.jpg'),
('Kia Sportage', 2020, 'Houston', 5, 'Automatic', 'Gasoline', 45.00, 4.2, 'SUV', 'Available', 'assets/kia.jpg'),
('Tesla Model 3', 2023, 'San Francisco', 5, 'Automatic', 'Electric', 90.00, 4.8, 'Electric', 'Available', 'assets/tesla.jpg');


