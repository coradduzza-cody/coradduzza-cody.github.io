# Customer Registration Form
Simulation of a registration form for a site, gives back the user's data. Built to demonstrate secure data acquisition.
Input block only shows up after clicking the "send" button.

![Application screenshot](application_screenshot.png)

## Installation
The application needs php to run.
Please refer to the official [installation instructions](https://www.php.net/manual/en/install.php) and install [XAMPP](https://www.apachefriends.org/download.html).

`git clone https://github.com/teachermarchesan/ps-coradduzza-cody` on `C:\xampp\htdocs` to access the program on `localhost`.

Start the Apache server from XAMPP and type `localhost` on your browser's search bar.

## Use
The MRC is a registration form for a site, it checks if the information given is valid and only goes through if there are no errors. It is only a simulation of a registration form, it does not save any data to a database yet.

### Configuration
No confuguration is needed, but you may edit the `index.php` file as you prefer.


## Features
The application validates the input based on certain rules.
<ul>
    <li><strong>Name and surname</strong>: only letters and white spaces allowed.</li>
    <li><strong>Email</strong>: checks if format is valid.</li>
    <li><strong>Phone number</strong>: only numbers allowed.</li>
    <li><strong>Address</strong>: Only letters, numbers, white space and ,.- allowed.</li>
    <li><strong>Credit card</strong>: checks if format is valid.</li>
    <li><strong>Password</strong>:</li>
    <ul>
    <li>Password must contain at least 8 characters.</li>
    <li>Password must contain at least one uppercase letter.</li>
    <li>Password must contain at least one lowercase letter.</li>
    <li>Password must contain at least one number.</li>
    <li>Password must contain at least one special character (!@#$%^&*).</li>
    </ul>
    <li><strong>Password confirmation</strong>: send an error if passwords do not match.</li>
</ul>
