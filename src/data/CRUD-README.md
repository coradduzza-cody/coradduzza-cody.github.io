# CRUD Application

A simple PHP-based CRUD (Create, Read, Update, Delete) application for managing client records with a MySQL database.

![Application Screenshot](docs/images/screenshot.png)

## Overview

This application demonstrates the fundamental operations of database interaction through a web interface. It allows you to manage a list of clients by adding, viewing, modifying, and removing records from a MySQL database.

## Prerequisites

- PHP (7.0 or higher recommended)
- MySQL
- Apache Server
- [XAMPP](https://www.apachefriends.org/download.html) (recommended for easy setup)

## Installation

1. **Install XAMPP**
   - Download and install XAMPP from the [official website](https://www.apachefriends.org/download.html)
   - Follow the [PHP installation instructions](https://www.php.net/manual/en/install.php) if needed

2. **Clone the Repository**
   ```bash
   cd C:\xampp\htdocs
   git clone https://github.com/teachermarchesan/ps-coradduzza-cody/CRUD
   ```

3. **Configure Database Connection**
   - Open `connection.php`
   - Update the `$password` variable with your MySQL password
   - If you don't have a password set, leave it as an empty string: `$password = "";`

4. **Start the Server**
   - Launch XAMPP Control Panel
   - Start the Apache and MySQL modules
   - Open your browser and navigate to `http://localhost/CRUD/index.php`

## Usage

### First Run

When you first access `index.php`, the application will automatically:
- Create the `mydb` database
- Set up the `Clients` table with the following fields:
  - `id` (auto-increment primary key)
  - `firstname`
  - `lastname`
  - `email`
- Redirect you to the main interface

### Managing Records

Once redirected to `main_interface.php`, you can perform the following operations:

#### Create
- Fill in the form at the top of the page with the client's information
- Click "Submit" to add a new record
- The new entry will appear in the table below

#### Read
- All existing records are displayed in a table format
- View ID, first name, last name, and email for each client

#### Update
- Click the "UPDATE" button next to any record
- You'll be redirected to `update_record.php` with a pre-filled form
- Modify the desired fields
- Click "Update" to save changes
- You'll be redirected back to the main table view

#### Delete
- Click the "DELETE" button next to any record
- **Warning:** This action is irreversible. The record will be permanently removed from the database

## File Structure

```
CRUD/
├── connection.php       # Database connection configuration
├── index.php           # Database and table setup
├── main_interface.php    # Main interface for viewing and managing records
├── insert_record.php   # Handles record creation
├── update_record.php   # Form and logic for updating records
├── delete_record.php   # Handles record deletion
├── styles.css          # Styling
└── README.md          # This file
```

## Important Notes

- **Data Persistence:** All data is stored locally in your MySQL database
- **Database Name:** The application uses a database named `mydb` by default

## License

This project is for educational purposes.

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.