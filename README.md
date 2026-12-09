# Student Management System

A simple full stack CRUD application to manage student records.

## Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js, Express.js
- **Database:** MySQL

## Features

- View all students in a table (Name, Age, Email, City, Actions)
- Add a new student
- Edit an existing student (details load into the form)
- Delete a student with a confirmation message

## Project Structure

```
student-management/
├── client/            # React frontend
│   └── src/
│       ├── App.jsx
│       └── App.css
└── server/            # Express backend
    ├── server.js      # App entry point
    ├── db.js          # MySQL connection
    ├── students.js    # Student API routes
    ├── schema.sql     # Database and sample data
    └── .env           # Database settings
```

## Prerequisites

- Node.js (v18 or higher)
- MySQL (WAMP / XAMPP / MySQL Server)

## How to Run

### 1. Set up the database

1. Start MySQL (WAMP or XAMPP).
2. Open `http://localhost/phpmyadmin`.
3. Click the **Import** tab, choose `server/schema.sql`, and click **Go**.

This creates the `student_management` database, the `students` table, and 6 sample records.

### 2. Run the Server

```bash
cd server
npm install
node server.js
```

You should see:

```
Server is running on http://localhost:5000
MySQL Database Connected Successfully!
```

### 3. Run the Client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173** in the browser. The server must be running on http://localhost:5000.

## Database Settings

The backend reads its settings from `server/.env`:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=student_management
DB_PORT=3306
```

If your MySQL has a password or uses a different port, update these values.

## API Endpoints

| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| GET    | `/api/students`     | Get all students   |
| POST   | `/api/students`     | Add a student      |
| PUT    | `/api/students/:id` | Update a student   |
| DELETE | `/api/students/:id` | Delete a student   |

## Troubleshooting

- **Table is empty or "Unable to load students":** make sure the server is running on port 5000.
- **"MySQL connection failed":** check that MySQL is running and the values in `server/.env` are correct.
- **"Table doesn't exist":** import `server/schema.sql` in phpMyAdmin.

## Author

Sandhiya M