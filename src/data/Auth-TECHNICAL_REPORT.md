## Problem Analysis
### Goal
Develop a web-based application to demonstrate how authentication of users works on a server.
### Functional prerequisites
The application needs to be able to create a database to register new users and validate existing ones.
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
```

### UML Diagram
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
    INDEX->>+login: redirect to log in
    login-->>database: validates $username, $email, $password
    login->>dashboard: session_start()
    dashboard->>logout: session_destroy()
```