# Notes App - Backend

This is the backend server for a full‑stack notes application. Built with Node.js, Express, and MongoDB, it provides a RESTful API for the frontend to create, read, update, and delete notes.

## ✨ Features

- RESTful API for notes (CRUD)
- MongoDB via Mongoose (ODM)
- User-specific notes (filter by `userId`)
- Flexible CORS configuration for frontend origins
- Environment-based configuration using `dotenv`

## 🚀 Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- CORS
- dotenv

## 📂 Project Structure

```
src/
├── config/
│   └── db.js         # Mongoose connection logic
├── models/
│   └── Notes.js      # Mongoose schema and model for Note
├── routes/
│   └── notes.js      # Express router for /api/notes
└── server.js         # Express app, middleware, routes, server start
```

## ⚙️ How It Works

1. server.js
   - Loads environment variables with `dotenv`.
   - Calls `connectDB()` to connect to MongoDB.
   - Configures CORS (uses `ALLOWED_ORIGINS`).
   - Uses `express.json()` for JSON body parsing.
   - Mounts `notesRouter` at `/api/notes`.
   - Starts server on `PORT` (default 5000).

2. models/Notes.js
   - Defines Note schema: `userId`, `title` (required), `content`.
   - Adds `createdAt` / `updatedAt` timestamps.
   - Optionally indexes `userId` / `createdAt`.

3. routes/notes.js
   - GET `/` — list notes, optional `?userId=<id>` filter, sorted by creation date.
   - POST `/` — create a note (requires `title`).
   - PUT `/:id` — update note by id.
   - DELETE `/:id` — delete note by id.

## API Endpoints

All endpoints are prefixed with `/api/notes`.

| Method | Endpoint | Description |
|---|---:|---|
| GET | / | Get all notes |
| GET | /?userId=<id> | Get all notes for a user |
| POST | / | Create a note. Body: `{ "title": "...", "content": "...", "userId": "..." }` |
| PUT | /:id | Update note by ID. Body: `{ "title": "...", "content": "..." }` |
| DELETE | /:id | Delete note by ID |

## 📋 Environment Variables

Create a `.env` file at the project root with:

```
PORT=5000
MONGODB_URI=mongodb+srv://...
ALLOWED_ORIGINS=http://localhost:5173,https://your-production-domain.com
```

Notes:
- `ALLOWED_ORIGINS` can be a comma-separated list of allowed frontend origins. For dev you can allow `http://localhost:5173`.

## 🏃‍♂️ Running Locally

1. Install dependencies:

```bash
npm install
```

2. Add `.env` with the variables above.

3. Start the server:

```bash
npm run dev    # or node src/server.js
```

Ensure the server logs show a successful MongoDB connection and that CORS is configured to allow your frontend origin. Use the frontend `VITE_API_URL` to point to `http://localhost:5000/api`.