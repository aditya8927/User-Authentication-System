# User Authentication System

A full-stack **User Authentication System** built with the MERN stack (MongoDB, Express.js, React.js, Node.js), using **bcrypt** for password hashing and **JWT** (JSON Web Tokens) for authentication and route protection.

## Features

- User registration (signup) with input validation
- Secure password hashing with `bcrypt` (passwords are never stored in plain text)
- User login with email and password verification
- JWT token generation with configurable expiration (`JWT_EXPIRES_IN`)
- Protected dashboard route verified via JWT middleware
- Basic role-based authorization middleware (`authorizeRoles`) for admin-only routes
- Logout functionality (clears stored JWT token on client and redirects to login)
- Displays logged-in user details (name, email, role, account creation date, session expiration)
- Simple, clean, and responsive UI for desktop and mobile

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Axios, CSS
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT (`jsonwebtoken`), `bcrypt`, `cors`, `dotenv`
- **Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Project Structure

```
User-Authentication-System/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/                  # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── dashboardRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
├── render.yaml
└── README.md
```

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/health` | Public | Server & MongoDB connection health check |
| `POST` | `/api/auth/register` | Public | Register a new user (hashes password with bcrypt) |
| `POST` | `/api/auth/login` | Public | Authenticate user and return a signed JWT |
| `GET` | `/api/auth/me` | Protected | Return currently authenticated user |
| `POST` | `/api/auth/logout` | Protected | Logout endpoint (client removes JWT) |
| `GET` | `/api/dashboard` | Protected | Return user profile & session info for dashboard |
| `GET` | `/api/dashboard/admin` | Protected (`admin`) | Example role-protected route |

## Local Setup

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/aditya8927/User-Authentication-System.git
cd User-Authentication-System
```

### 2. Configure and run the backend (`server/`)

```bash
cd server
npm install
cp .env.example .env
```

Update `server/.env` with your MongoDB connection string and a strong `JWT_SECRET`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/user_auth_db?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_key
JWT_EXPIRES_IN=1h
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 3. Configure and run the frontend (`client/`)

Open a new terminal:

```bash
cd client
npm install
cp .env.example .env
```

Update `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

## Deployment Guide

### 1. Database — MongoDB Atlas

1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and save the username/password.
3. In **Network Access**, allow access from Render (`0.0.0.0/0` for demo/assignment deployments).
4. Copy the Node.js connection string (`mongodb+srv://...`).

### 2. Backend — Render

1. Go to [Render](https://render.com) and create a new **Web Service** (or **Blueprint** using `render.yaml`) connected to `aditya8927/User-Authentication-System`.
2. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
   - `JWT_EXPIRES_IN` = `1h`
   - `CLIENT_URL` = your deployed Vercel frontend URL (e.g., `https://your-app.vercel.app`)
4. Deploy and verify `https://<your-render-url>/api/health` returns `"database": "connected"`.

### 3. Frontend — Vercel

1. Go to [Vercel](https://vercel.com) and import `aditya8927/User-Authentication-System`.
2. Set:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-render-url>/api`
4. Deploy and copy the live Vercel URL.
5. Make sure `CLIENT_URL` in Render matches your live Vercel URL (no trailing slash).

## Security Notes

- Passwords are hashed using `bcrypt` with 10 salt rounds.
- Password fields are excluded from Mongoose queries by default (`select: false`).
- `.env` files are ignored by `.gitignore` and never committed to GitHub.
- JWTs expire automatically according to `JWT_EXPIRES_IN`.
- CORS is restricted to the origins listed in `CLIENT_URL`.
