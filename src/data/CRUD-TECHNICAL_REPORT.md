## Problem Analysis
### Goal
Develop a web-based application to store, edit, and delete information about clients in a comprehensive and user-friendly way. The system should provide a simple interface for managing client records without requiring the user to have direct knowledge of SQL or database management.
### Functional prerequisites
The application needs to be able to create a database and interact with it to allow the user to create, read, update and delete data on it easily, without necessarily having prior knowledge of SQL.
### Non-Functional Requirements
- **Performance**: The application should respond to user actions within 2 seconds for standard operations
- **Usability**: The interface must be intuitive enough for users without SQL knowledge to operate
- **Reliability**: Data persistence must be guaranteed; all CRUD operations should be atomic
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
![Clients Table](images/client_diagram.png)
### UML Diagrams (Application Flow)
![Application](images/application_diagram.png)
