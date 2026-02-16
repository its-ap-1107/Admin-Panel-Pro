# Backend Logic Explanation

This document explains the implementation of core features in the backend, including email notifications, slug generation, and data sorting/pagination.

## 1. Slug Generation (Role-Based)

**Location:** `server/src/models/User.js`

We implement a custom slug generation strategy that assigns slugs based on the user's role and an incrementing number (e.g., `developer-1`, `developer-2`).

**How it works:**
- We utilize Sequelize Hooks (`beforeCreate` and `beforeUpdate`).
- When a user is being created or their role is updated:
    1.  The system queries the `users` table to find the **last created user** with the same role.
    2.  It uses Sequelize's `Op.like` operator to filter slugs matching the pattern `${role}-%`.
    3.  It orders the results by `id` in descending order to get the most recent one.
- **Increment Logic:**
    - If a previous user exists (e.g., `developer-5`), we extract the number (`5`), increment it to `6`, and set the new slug to `developer-6`.
    - If no user exists for that role, the slug starts at `role-1` (e.g., `developer-1`).

## 2. Email Notifications

**Location:** `server/src/utils/emailService.js` & `server/src/controllers/authController.js`

We use **Nodemailer** to send email notifications.

**Setup (`emailService.js`):**
- Configures a transporter using SMTP settings from `.env` (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, etc.).
- Exports a `sendEmail` function that handles the actual sending process.

**Usage (`authController.js`):**
- When a new user registers (`registerUser`), the system checks if an `ADMIN_EMAIL` is configured in the environment variables.
- If configured, it calls `sendEmail` to notify the admin about the new registration.
- The email contains the new user's name and email address, prompting the admin to review and approve the account.

## 3. Sorting, Pagination, and Searching

**Location:** `server/src/controllers/userController.js` & `server/src/utils/pagination.js`

We implemented a robust system to handle large datasets efficiently.

### Pagination
- **`getPagination` Util**: Converts `page` (1-based index) and `limit` query parameters into Sequelize's `limit` and `offset` values.
- **`getPagingData` Util**: Formats the database response to include metadata like `totalItems`, `totalPages`, and `currentPage`.

### Sorting
- Accepts `sortBy` (column name) and `order` (ASC/DESC) query parameters.
- Defaults to sorting by `createdAt` in `DESC` (descending) order if no parameters are provided.
- Dynamic sorting is applied directly to the Sequelize query using the `order` option.

### Searching
- Accepts a `search` query parameter.
- Constructs a dynamic `where` clause using Sequelize `Op.or` (OR operator).
- Performs partial matches (`Op.like`) across multiple fields: `name`, `email`, and `role`.
- This allows admins to find users by typing any part of their details.

## 4. Authentication & Authorization

**Location:** `server/src/controllers/authController.js` & `server/src/middleware/authMiddleware.js`

- **Registration**: Hashes passwords using `bcryptjs` before saving to the database.
- **Login**: Verifies credentials and checks if `user.isApproved` is true. If not approved, login is denied.
- **Token**: Uses JWT (JSON Web Tokens) to authenticate requests.
- **Protection**: Middleware checks for a valid JWT in the `Authorization` header to protect private routes.
