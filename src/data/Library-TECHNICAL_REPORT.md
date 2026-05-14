# Library Project
### Goal
The goal was to create an application that simulates a library, where you can see available books and borrow them.
## Architectural design
### Logical Network Schema
The application follows a simple client-server architecture:
- **Client**: Web browser accessing the application through HTTP
- **Web Server**: Apache server (via XAMPP) serving PHP files
- **Database Server**: MySQL server (via XAMPP) storing client data
- **Communication**: All components run on localhost for development purposes

```
[Web Browser] <--HTTP--> [Apache Server + PHP] <--MySQL Protocol--> [MySQL Database]
```

### File Structure
```
Library/
├── db-connection.php       # Database connection
├── admin-actions.php       # Useful functions for admins
├── signup.php              # Signup page
├── login.php               # Login page
├── sidebar.php             # Sidebar to include in each page
├── index.php               # Home page
├── books.php               # Page with books table
├── publishers.php          # Page with publishers table
├── book.php                # Dedicated page for singular book
├── borrow-book.php         # Function to borrow the book
├── publisher.php           # Dedicated page for singular publisher
├── style.css               # Styling
├── README.md               # Information about installation and how to use!
└── docs/
    ├── TECHNICAL_REPORT.md     # This file
    └── assets                  # Various assets, like images
        ├── books.json              # JSON file with books' information
        ├── publishers.json         # JSON file with publishers' information
        ├── users.json              # JSON file with test users
        ├── various images
        └── books                   # Books' cover images
```

### Flowchart


### ER Database Diagram
```mermaid
---
config:
  theme: redux-dark
  look: classic
---
erDiagram

    BOOKS {
        VARCHAR(13) isbn PK
        VARCHAR(255) title "NOT NULL"
        VARCHAR(255) author "NOT NULL"
        VARCHAR(255) image_link
        INT(4) publication_year
        INT(11) pages
        VARCHAR(50) language
        VARCHAR(50) country
        INT available_copies "DEFAULT 3"
        TEXT description
        INT(11) publisher_id FK
    }

    PUBLISHERS {
        INT(11) *id PK "AUTO_INCREMENT"
        VARCHAR(255) name "NOT NULL"
        VARCHAR(255) email "NOT NULL, UNIQUE"
        VARCHAR(255) website
    }

    GENRES {
        INT(11) *id PK "AUTO_INCREMENT"
        VARCHAR(255) name "NOT NULL, UNIQUE"
    }

    BOOK_GENRES {
        VARCHAR(13) book_isbn "PK, FK"
        INT(11) genre_id "PK, FK" 
    }

    USERS {
        INT(11) id "AUTO_INCREMENT, PK"
        VARCHAR(255) username "NOT NULL, UNIQUE"
        VARCHAR(255) password "NOT NULL"
        VARCHAR(255) email "NOT NULL, UNIQUE"
        ENUM role "NOT NULL, DEFAULT 'user'"
    }

    BORROWINGS {
        INT(11) id "AUTO_INCREMENT, PK"
        INT(11) user_id "FK -> USERS(id)"
        VARCHAR(13) isbn "FK -> BOOKS(isbn)"
        DATE borrow_date
        INT(11) borrow_days
        ENUM state "NOT NULL, DEFAULT 'asked'"
        BOOL overdue_alarm "DEFAULT FALSE"
        DATE return_date
    }
    
    BOOKS ||--O{ BOOK_GENRES : has
    GENRES ||--O{ BOOK_GENRES : gives
    PUBLISHERS }O--|| BOOKS : publishes
    USERS ||--O{ BORROWINGS : handles
    BOOKS ||--O{ BORROWINGS : gets

```
