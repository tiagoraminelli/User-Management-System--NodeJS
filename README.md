# User-Management-System--NodeJS

A **Node.js + MySQL REST API** for managing users, donors, and staff in a museum context.
Built with **Express**, **MySQL**, and modern JavaScript practices, including async/await and validation.

---

## Features

- CRUD operations for users (`create`, `read`, `update`, `delete`)
- Soft delete functionality using `status` field
- Automatic tracking of `created_at` and `updated_at` timestamps
- Validation for required fields, email format, and string lengths
- Clean architecture with **Models**, **Controllers**, **Routes**, and **Middleware**
- Error handling middleware for consistent API responses

---

## Database Structure

Main table: `persona` (users)

| Field      | Type         | Notes                          |
| ---------- | ------------ | ------------------------------ |
| id         | INT(11)      | Primary key, auto-increment    |
| nombre     | VARCHAR(255) | Required                       |
| apellidos  | VARCHAR(255) | Required                       |
| telefono   | VARCHAR(255) | Optional                       |
| email      | VARCHAR(255) | Optional, validated            |
| created_at | TIMESTAMP    | Auto-set on insert             |
| updated_at | TIMESTAMP    | Auto-updated on update         |
| status     | BOOLEAN      | TRUE = active, FALSE = deleted |

> Other tables: Donors, Pieces, Classifications, Museum Sections, etc.



## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/MuseumUserManager.git
cd MuseumUserManager
```

    2. Install dependencies:

npm install

Configure `.env` with your database credentials:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME= ""DATABASE""
PORT=3000

---

## API Endpoints (Example)

* `GET /users` → List all active users
* `GET /users/:id` → Get a single user by ID
* `POST /users` → Create a new user
* `PUT /users/:id` → Update an existing user
* `DELETE /users/:id` → Soft delete a user (`status = FALSE`)


## Notes

* All endpoints return JSON responses
* Validation errors return **400 Bad Request** with descriptive messages
* Server errors return **500 Internal Server Error** with stack trace in development
