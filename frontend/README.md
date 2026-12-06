# Smart Employee Management System (SmartHR)

A full-stack employee management application built with **Spring Boot**, **React**, and **MySQL**. It provides separate Admin and Employee experiences for managing employee information and common HR operations.

## Project Overview

### Admin features
- Admin login with role-based access.
- Add, view, update, search, and delete employee records.
- Manage departments.
- Manage employee attendance.
- Review and manage leave requests.
- Manage payroll records.
- View HR reports and summaries.
- Send employee welcome emails with a password-setup link.

### Employee features
- Employee login.
- Employee dashboard.
- View personal employee information.
- Access attendance, leave, and payroll information.
- Apply for leave.
- Create an account password using the welcome email link.

### Security and notifications
- Spring Security with JWT authentication.
- Passwords stored using BCrypt password hashing.
- Role-based access for Admin and Employee APIs.
- Email notifications using Spring Mail (Gmail SMTP in local development).

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS, Axios, React Router, lucide-react |
| Backend | Java, Spring Boot, Spring Web, Spring Data JPA, Spring Security |
| Database | MySQL |
| Authentication | JWT, BCrypt |
| Email | Spring Boot Mail |

## Project Structure

```text
HR_Management_Application/
├── backend/
│   ├── src/
│   └── pom.xml
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- JDK 17 or a compatible supported JDK
- Maven
- Node.js and npm
- MySQL Server
- Git (optional, for source control)

## Run the Project Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd HR_Management_Application
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your GitHub repository URL.

### 2. Create the MySQL database

Open MySQL and run:

```sql
CREATE DATABASE hr_platform;
```

### 3. Configure the backend

Open:

`backend/src/main/resources/application.properties`

Configure your own local database connection and email settings. Example structure:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hr_platform
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=YOUR_GMAIL_ADDRESS
spring.mail.password=YOUR_GMAIL_APP_PASSWORD
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

app.frontend-url=http://localhost:5173
```

Use a **Google App Password**, not your normal Gmail password. Keep all real credentials and JWT secrets private. Do not commit them to GitHub.

Check the project's existing `application.properties` for any additional required settings, such as the JWT secret, and configure those locally as well.

### 4. Start the Spring Boot backend

Open a terminal:

```bash
cd backend
mvn spring-boot:run
```

The backend normally runs at:

`http://localhost:8080`

### 5. Start the React frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server normally runs at:

`http://localhost:5173`

Open that address in your browser.

## Important Configuration Notes

- The frontend API requests must point to the backend URL being used.
- For local development, the frontend URL is normally `http://localhost:5173`.
- The password setup link uses the `app.frontend-url` setting.
- When deploying, update frontend and backend URLs and configure secrets through the hosting provider's environment settings.
- Do not publish database passwords, Gmail App Passwords, JWT secrets, or private tokens.

## Main Modules

1. Authentication and role-based access
2. Employee Management
3. Department Management
4. Attendance Management
5. Leave Management
6. Payroll Management
7. Reports and Analytics
8. Email Notifications

## Developer

Add your name and contact details here if you want them displayed in the public repository.
