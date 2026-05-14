## Problem Analysis
### Goal
Create an application to store clients' information on a shared database, with a login system for employees. It merges the Authentication and the CRUD applications.
### Functional prerequisites
- **Database creation**: the application needs to be able to create a database to register new users and create new clients.
- **Authentication**: users' information should be authenticated both when registering and when logging in.
- **Create, read, update and delete clients**: when an authenticated user is logged in, they should be able to interact with the clients table efficently.
### Non-Functional Requirements

- **Usability**: The interface must be intuitive enough for users without SQL knowledge to operate
- **Portability**: The application should run on any system with PHP and MySQL installed (Windows, Linux, macOS)
- **Maintainability**: Code should be organized in separate files for different functionalities to facilitate future modifications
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

### File structure
```
Clients/
├── db-connection.php   # Database connection configuration with database and table setup
├── index.php           # Handles user registration
├── login.php           # Login if user is already registered
├── dashboard.php       # Dashboard only accessible by logged-in users
├── logout.php          # Destroys the session
├── classClients.php    # Class file for clients
├── classUser.php       # Class file for users
├── deleteclient.php    # Deletes a client from the database
├── style.css           # Styling
├── README.md           # Installation, usage
└── docs/
    ├── TECHNICAL_REPORT.md     # This file
    └── images

```

### ER Diagram (Database)
```mermaid
---
config:
  theme: redux-dark
  look: classic
---
erDiagram
    USERS {
        INT(11) *id PK "AUTO_INCREMENT"
        VARCHAR(50) username UK "NOT NULL, UNIQUE"
        VARCHAR(100) email UK "NOT NULL, UNIQUE"
        VARCHAR(255) password "NOT NULL, UNIQUE"
        ENUM role "DEFAULT 'user'"
        ENUM status "DEFAULT 'active'"
        TIMESTAMP created_at "DEFAULT CURRENT_TIMESTAMP"
    }

    CLIENTS {
        INT(11) *id PK "AUTO_INCREMENT"
        VARCHAR(50) first_name UK "NOT NULL"
        VARCHAR(50) last_name UK "NOT NULL"
        VARCHAR(100) email UK "NOT NULL, UNIQUE"
        VARCHAR(15) phone
        TIMESTAMP created_at "DEFAULT CURRENT_TIMESTAMP"
    }
```

### UML Class Diagram
```mermaid
---
config:
  theme: redux-dark
  look: classic
---

classDiagram
  class Clients{
    +createClient()
    +getClientById()
    +getAllClients()
    +updateClient()
    +deleteClient()
  }

  class Users{
    +insertUser()
    +verificaCredenzialiLogin()
  }

```

### Sequence Diagram
```mermaid
---
config:
  theme: redux-dark
  look: classic
---
sequenceDiagram
    participant database
    participant INDEX
    participant login
    participant dashboard
    participant logout
    INDEX-->>+database: saves $username, $email, $password
    INDEX->>+dashboard: session_start()
    login-->>database: validates $username, $email, $password
    login->>dashboard: session_start()
    dashboard<<-->>database: save and read client data
    dashboard->>logout: session_destroy()
```
