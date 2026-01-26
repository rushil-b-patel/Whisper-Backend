# Whisper Backend

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express-4-lightgrey?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-8.6-brightgreen?logo=mongodb" />
  <img src="https://img.shields.io/badge/license-MIT-blue" />
</p>

## Project Overview

This repository (`Whisper-Server`) contains the **backend API** for the Whisper platform. It serves as the core engine, managing data persistence, user authentication, and business logic for the frontend application.

The server is built with **Node.js** and **Express.js**, using **MongoDB** as the database. It exposes a robust RESTful API that handles everything from user registration to complex post interactions and voting mechanisms.

### Key Capabilities
- **RESTful API Design**: Predictable resource-oriented URLs, standard HTTP response codes, and JSON-encoded responses.
- **Secure Authentication**: Implementation of JWT (JSON Web Tokens) for stateless authentication and Google OAuth 2.0.
- **Data Management**: Schema-based data modeling using Mongoose for reliable data structure.
- **Email Services**: Integration with Nodemailer for sending transactional emails (account verification, password resets).
- **File Uploads**: Handling media uploads safely using Multer.
- **Security**: Centralized error handling, CORS configuration, and secure password hashing with bcrypt.

---

## Architecture & Tech Stack

The backend follows a **Model-View-Controller (MVC) pattern** (adapted for API-only structure as Model-Controller-Route) to separate concerns and maintain code scalability.

| Category | Technology | Purpose |
|----------|------------|---------|
| **Runtime** | Node.js (v18+) | JavaScript runtime environment |
| **Framework** | Express.js | Web framework for handling HTTP requests |
| **Database** | MongoDB | NoSQL database for flexible data storage |
| **ODM** | Mongoose | Object Data Modeling for MongoDB |
| **Auth** | JWT & Google Auth Library | Secure user authentication strategies |
| **Hashing** | Bcrypt.js | Password hashing for security |
| **Email** | Nodemailer | Sending system emails |

**Project Structure Overview:**
- `controllers/`: Logic for handling requests and generating responses.
- `models/`: Mongoose schemas defining data structures (User, Post, Comment).
- `routes/`: API route definitions mapping URLs to controllers.
- `middlewares/`: Functions for request processing (Auth checks, Error handling).
- `utils/`: Helper functions and utilities.
- `config/`: Configuration files (Database connection).

---

## Getting Started

Follow these steps to set up the server locally for development.

### Prerequisites
- **Node.js**: Version 18 or higher.
- **MongoDB**: A running MongoDB instance (Local or Atlas Cloud).
- **Git**: For version control.

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/rushil-b-patel/Whisper-Server.git
   cd Whisper-Server
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory by copying the sample:
   ```bash
   cp .env.sample .env
   ```

   **Required Variables in `.env`:**
   | Variable | Description |
   |----------|-------------|
   | `PORT` | Port for the server to listen on (default: 8080) |
   | `MONGO_URI` | Connection string for your MongoDB database |
   | `JWT_SECRET` | Secret key for signing JSON Web Tokens |
   | `CLIENT_URL` | URL of the frontend (for CORS) |
   | `GOOGLE_CLIENT_ID` | OAuth Client ID from Google Cloud Console |

   *(Add other variables like mail credentials as needed from `.env.sample`)*

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:8080` (or your configured PORT).

### Docker Support

To run the server in a container:

```bash
# Build the image
docker build -t whisper-server .

# Run the container
docker run -p 8080:8080 --env-file .env whisper-server
```

---

## API Documentation

While full Swagger docs are in progress, here are the primary resource endpoints:

- **Auth**: `/api/v1/auth` - Login, Register, Google Auth, Verify Email
- **Posts**: `/api/v1/posts` - Create, Read, Update, Delete posts
- **Comments**: `/api/v1/comments` - Add and manage comments
- **Users**: `/api/v1/users` - Profile management
- **Departments**: `/api/v1/departments` - Fetch posts by department

---

## Contribution Guidelines

We welcome contributions! Please follow these steps to contribute:

1. **Fork the Repo**: Create your own copy of the repository.
2. **Create a Branch**: Use a descriptive name (e.g., `feat/add-rate-limiting`).
3. **Commit Changes**: Keep commits small and descriptive.
4. **Lint & Format**: Ensure your code passes linting checks.
   ```bash
   npm run lint
   npm run format
   ```
5. **Open a Pull Request**: Submit your PR with a clear description of the changes.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Contact for Queries

**Rushil Patel** - [GitHub Profile](https://github.com/rushil-b-patel)
