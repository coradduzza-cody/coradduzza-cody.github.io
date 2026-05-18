## Table of Contents
- [Introduction](#library-project)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [File structure](#file-structure)
- [Important notes](#important-notes)
- [License](#license)
- [Contributing](#contributing)

Check out the [Technical report](docs/TECHNICAL_REPORT.md) for more information on how it was made!

# Library Project
The goal is to create a functioning Library Management application, where people can check books out, see if they're avaiable and borrow them.
**This is a work in progress.**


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
   git clone https://github.com/teachermarchesan/ps-coradduzza-cody/Library
   ```

3. **Configure Database Connection**
   - Open `db-connection.php`
   - Update the `$password` variable with your MySQL password
   - If you don't have a password set, leave it as an empty string: `$password = "";`

4. **Start the Server**
   - Launch XAMPP Control Panel
   - Start the Apache and MySQL modules
   - Open your browser and navigate to `http://localhost/Library/index.php`

## Usage
### First Run
When you first access `index.php`, the application will automatically:
- Create the `library` database.
- Set up the `books`, `publishers` and `genres` tables, plus a `book_genres` table to connect one book to multiple genres.
- Populate the database with data from `books.json` and `publishers.json`.

### Home page
- **Search bar** to look up a book by its name or its author's name.
- **Navigation** to easily access every section of the site (present in every page.)
- **About section** with information on the Library.

![Home Page](docs/assets/index.png)

### Books
- **Search bar** to look up a book by its name or its author's name.
- **Books Table** where you can see information about the books.

![Books Page](docs/assets/books.png)

### Publishers

- **Publishers Table** where you can see information about the publishers.

![Publishers Page](docs/assets/publishers.png)

### Dedicated Pages
Clicking on any book or publisher's name will redirect you to a dedicated page where information about the book or publisher is shown in an orderly way.

![Dedicated Book page](docs/assets/dedicated_book.png)
![Dedicated Publisher page](docs/assets/dedicated_publisher.png)

### Dashboard
The dashboard looks different depending on whether the user is a standard user or an administrator.
The user can see his borrowings:
![User Dashboard](docs/assets/UserDashboard.png)
While the admin can manage users and borrowings:
![Admin Dashboard](docs/assets/AdminDashboard.png)

## Admin Powers
The admin has a lot of possible actions, such as:
- Create, delete or modify existing books
- Edit or delete users' data
- Approve borrowings or classify them as returned

## Important Notes

- **Data Persistence:** All data is stored locally in your MySQL database
- **Database Name:** The application uses a database named `library` by default

## License

This project is for educational purposes.

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.