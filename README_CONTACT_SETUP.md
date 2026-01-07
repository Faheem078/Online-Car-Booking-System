# Car Rental Backend Setup with PHP and MySQL

This guide explains how to set up and run the contact form, login, and registration functionality for the Car Rental React application using PHP and MySQL on localhost with XAMPP.

## Prerequisites

- XAMPP installed (includes Apache, MySQL, PHP)
- Node.js and npm (for running the React app)
- The Car Rental React project

## Setup Instructions

### 1. Start XAMPP

1. Open XAMPP Control Panel
2. Start Apache and MySQL services

### 2. Set up the Database

1. Open your browser and go to `http://localhost/phpmyadmin`
2. Create a new database named `car_rental`
3. Import the database schema:
   - Go to the Import tab
   - Choose the file `backend/database.sql` from your project
   - Click Go to import

Alternatively, you can run the SQL commands manually in phpMyAdmin:

```sql
CREATE DATABASE IF NOT EXISTS car_rental;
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
```

### 3. Configure PHP Backend

1. Place the `backend` folder in your XAMPP htdocs directory:
   - Copy the entire `backend` folder to `C:\xampp\htdocs\` (Windows)
   - Or `/opt/lampp/htdocs/` (Linux/Mac)

2. The PHP files should be accessible at:
   - `http://localhost/backend/contact.php`
   - `http://localhost/backend/login.php`
   - `http://localhost/backend/register.php`

### 4. Run the React Application

1. Open a terminal/command prompt
2. Navigate to the car rental project directory
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Open your browser and go to the URL shown (usually `http://localhost:5173` or similar)

### 5. Test the Functionality

#### Contact Form:
1. Navigate to the Contact page in your React app
2. Fill out the contact form
3. Submit the form
4. Check phpMyAdmin to verify the data was saved in the `contacts` table

#### Registration:
1. Navigate to the Register page
2. Fill out the registration form
3. Submit the form
4. Check phpMyAdmin to verify the user was added to the `users` table

#### Login:
1. Navigate to the Login page
2. Use the credentials from registration
3. Submit the form
4. You should see a success message

## File Structure

```
car rental/
├── backend/
│   ├── contact.php      # PHP script to handle contact form submissions
│   ├── login.php        # PHP script to handle user login
│   ├── register.php     # PHP script to handle user registration
│   └── database.sql     # Database schema
├── src/
│   └── pages/
│       ├── Contact.jsx  # Updated React contact component
│       ├── Login.jsx    # Updated React login component
│       └── Register.jsx # Updated React register component
└── README_CONTACT_SETUP.md
```

## Troubleshooting

- **CORS errors**: The PHP files include CORS headers to allow requests from the React app
- **Database connection issues**: Ensure MySQL is running and the database exists
- **Form not submitting**: Check browser console for errors and ensure the PHP files are accessible
- **Data not saving**: Verify the database credentials in PHP files (default: root, no password)
- **Login fails**: Ensure the user is registered and password is correct

## Security Notes

- This is a basic setup for development purposes
- Passwords are hashed using PHP's password_hash function
- In production, use proper authentication, input validation, and security measures
- Consider using environment variables for database credentials
- Implement proper error handling and logging
- Add session management for user authentication
