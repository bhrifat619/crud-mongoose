# CRUD - Modular Node.js API

This project implements a scalable, robust, and clean RESTful API backend using Node.js, Express, and MongoDB (via Mongoose). It employs a **Modular Architecture** and the **Service Layer Pattern** to ensure strict separation of concerns, high maintainability, and easy scalability as the application grows.

## ✨ Key Features

* **Modular Design:** Code is organized by domain (`module/user`) rather than by type (routes, controllers).

* **Service Layer:** Business logic is isolated in services, keeping controllers clean and focused on request handling.

* **Full CRUD Functionality:** Supports all necessary Create, Read, Update, and Delete operations for resources.

* **Centralized Configuration:** Dedicated folder for environment and database setup.

* **Secure:** Utilizes environment variables (`.env`) for configuration and a dedicated middleware for authentication.

## 🛠️ Tech Stack

| Technology | Purpose | 
 | ----- | ----- | 
| **Node.js** | JavaScript runtime environment. | 
| **Express.js** | Minimalist and flexible web application framework. | 
| **MongoDB** | High-performance, schema-less NoSQL database. | 
| **Mongoose** | Elegant MongoDB object modeling for Node.js. | 
| **dotenv** | Loads environment variables for secure configuration. | 

## 📁 Project Structure

The structure is designed to be highly intuitive, with primary application logic residing inside the `src` folder.
```
├── node_modules/       # Project dependencies
├── src/
│   ├── config/         # Environment variables and Database connection setup
│   │   ├── connection.js # Mongoose database connection setup
│   │   └── envConfig.js  # Loads application environment variables
│   ├── middleware/     # Reusable functions executed before or after route handlers
│   │   └── auth.js       # Authentication and authorization middleware (e.g., JWT verification)
│   ├── module/         # Core business logic organized by domain (Modular Architecture)
│   │   └── user/       # The 'User' Domain/Resource module
│   │       ├── user.controller.js # Handles request/response, delegates to service
│   │       ├── user.model.js      # Mongoose Schema/Model definition
│   │       ├── user.route.js      # Defines API endpoints for user resource (e.g., /api/v1/users)
│   │       └── user.service.js    # Contains ALL business logic (e.g., password hashing, complex queries)
│   └── app.js          # Express application initialization and global middleware setup
├── .env                # Actual environment variables (ignored by Git)
├── .gitignore          # Files and folders to exclude from version control
├── package.json        # Project dependencies and scripts
└── server.js           # Application entry point (starts server, connects DB, loads app.js)
```
### Modular Component Flow

The request lifecycle for the `user` resource follows this path:

1. **`server.js`** loads **`app.js`**.

2. **`app.js`** mounts **`module/user/user.route.js`**.

3. Request hits a route defined in `user.route.js` (e.g., `POST /api/v1/users`).

4. The route may run **`middleware/auth.js`** (if protected).

5. The route calls a function in **`user.controller.js`**.

6. The controller immediately calls a function in **`user.service.js`**.

7. The service executes the business logic, interacting with **`user.model.js`** to communicate with MongoDB.

8. The result flows back up to the controller, which sends the final HTTP response.

