## Table of Contents
- [Introduction](#clients-application)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [File structure](#file-structure)
- [Important notes](#important-notes)
- [License](#license)
- [Contributing](#contributing)

Also check the [TECHNICAL REPORT](docs/TECHNICAL_REPORT.md) for more information about how the application was made!

# Clients Application
The program simulates an application to store clients' information on a shared database, with a login system for employees. It merges the Authentication and the CRUD applications.
### Key features
- Insertion of users and clients into a DataBase
- Authentication of users' username, email and password
- Locally hosted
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
   git clone https://github.com/teachermarchesan/ps-coradduzza-cody/Clients
   ```

3. **Configure Database Connection**
   - Open `db-connection.php`
   - Update the `$password` variable with your MySQL password
   - If you don't have a password set, leave it as an empty string: `$password = "";`

4. **Start the Server**
   - Launch XAMPP Control Panel
   - Start the Apache and MySQL modules
   - Open your browser and navigate to `http://localhost/Clients/index.php`

## Usage
### First Run
When you first access `index.php`, the application will automatically:
- Create the `mydba_clients` database
- Set up the `users` table with the following fields:
  - `id` (auto-increment primary key)
  - `username`
  - `email`
  - `password`
  - `role`
  - `status`
  - `created_at`
- Set up the `clients` table with the following fields:
    - `id` (auto-increment primary key)
    - `first_name`
    - `last-name`
    - `email`
    - `phone`
    - `created_at`

### User creation
The creation of the user is handled by `index.php`. The file will:
- Verify that all fields are filled properly
- Verify that users with the username or email of your choice doesn't already exist in the DB
- Insert the user's data inside the table
- Redirect you to `login.php` if no errors occur

![registration form screenshot](docs/images/register.png)

### User Validation
After creating a user, you have to log-in to view the dashboard on `Clients/login.php`. The file will:
- Verify that all fields are filled properly
- Verify if the email/username and password correspond with those of an existing user
- Start the session and redirect you to `dashboard.php`

![login form screenshot](docs/images/login.png)

### Dashboard
The Dashboard will only show up if the session is valid, otherwise it will redirect you to the login page.
It's job is to show you clients' data and let you interact with the database to create, read, update and delete users.

![dashboard screenshot](docs/images/dashboard.png)

### Update
This is how the updateclient.php looks.

![update screenshot](docs/images/update.png)

## Important Notes

- **Data Persistence:** All data is stored locally in your MySQL database
- **Database Name:** The application uses a database named `mydb_auth` by default

## License

This project is for educational purposes.

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.