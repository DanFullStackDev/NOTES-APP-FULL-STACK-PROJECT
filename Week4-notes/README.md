# 📝 Full‑Stack Notes App

This is a MERN (MongoDB, Express, React, Node.js) notes application. The React frontend communicates with an Express + MongoDB backend via a REST API. Clerk is used for authentication (optional—project can run with a fake user id for local testing).

## ✨ Features

- Full CRUD for notes (create, read, update, delete)
- User‑scoped notes (filter by userId)
- Authentication via Clerk (optional for local dev)
- RESTful API with Express + Mongoose
- Frontend built with React, Vite, Tailwind CSS, Radix UI
- Axios for HTTP requests
- CORS support and environment based config

## 🚀 Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, CORS, dotenv  
- Frontend: React, Vite, Tailwind CSS, Radix UI, Clerk (auth), Axios

## Project layout (example)

```
backend/
├── src/
│   ├── config/db.js
│   ├── models/Notes.js
│   ├── routes/notes.js
│   └── server.js
frontend/
├── src/
│   ├── pages/Dashboard.jsx
│   ├── components/NewNoteDialog.jsx
│   ├── components/NoteCard.jsx
│   └── lib/api.js
└── vite config / index
```

## Environment variables

Backend (.env in backend folder):
```
PORT=5000
MONGODB_URI=mongodb+srv://...
ALLOWED_ORIGINS=http://localhost:5173
```

Frontend (.env.local in frontend folder):
```
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_FAKE_USER_ID=user_...   # optional for testing without Clerk
```

Note: VITE_API_URL should point to backend base URL. If api.js sets baseURL to include `/api`, use consistent values (avoid double `/api/api`).

## Running locally

Open two terminals.

1) Backend
```bash
# from backend folder
npm install
# ensure .env exists
npm run dev    # or node src/server.js
```

2) Frontend
```bash
# from frontend folder
npm install
# ensure .env.local exists
npm run dev
# open http://localhost:5173
```

## Quick testing with curl

Create a note:
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Seed","content":"seeded","userId":"demo-abc-123"}'
```

List notes:
```bash
curl http://localhost:5000/api/notes
curl "http://localhost:5000/api/notes?userId=demo-abc-123"
```

## Common troubleshooting

- Axios "Network Error": backend not running or CORS/preflight blocked. Check backend console and enable CORS for frontend origin.
- Empty GET []: DB has no documents or userId filter returned no matches. Seed data or remove filter to inspect.
- Clerk message about development keys: informational in dev only.
- Radix Dialog warning: add Dialog.Description or aria-describedby to DialogContent to silence accessibility warning.

## Optional utilities

- Add a seed script (backend/seed.js) to populate sample notes.
- Use Postman / curl / mongosh / MongoDB Compass to inspect DB.

## Deployment notes

- Replace Clerk dev keys with production keys.
- Restrict ALLOWED_ORIGINS in production and use secure environment variables.
- Use proper production build for frontend (vite build) and deploy backend to a hosted Node service with a managed MongoDB instance.

---

This README is a minimal reference for local development and debugging. Adjust paths and scripts to match your repository layout.// filepath: c:\Users\user\OneDrive\Desktop\PLP MERN STACK\README.md
# 📝 Full‑Stack Notes App

This is a MERN (MongoDB, Express, React, Node.js) notes application. The React frontend communicates with an Express + MongoDB backend via a REST API. Clerk is used for authentication (optional—project can run with a fake user id for local testing).

## ✨ Features

- Full CRUD for notes (create, read, update, delete)
- User‑scoped notes (filter by userId)
- Authentication via Clerk (optional for local dev)
- RESTful API with Express + Mongoose
- Frontend built with React, Vite, Tailwind CSS, Radix UI
- Axios for HTTP requests
- CORS support and environment based config

## 🚀 Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, CORS, dotenv  
- Frontend: React, Vite, Tailwind CSS, Radix UI, Clerk (auth), Axios

## Project layout (example)

```
backend/
├── src/
│   ├── config/db.js
│   ├── models/Notes.js
│   ├── routes/notes.js
│   └── server.js
frontend/
├── src/
│   ├── pages/Dashboard.jsx
│   ├── components/NewNoteDialog.jsx
│   ├── components/NoteCard.jsx
│   └── lib/api.js
└── vite config / index
```

## Environment variables

Backend (.env in backend folder):
```
PORT=5000
MONGODB_URI=mongodb+srv://...
ALLOWED_ORIGINS=http://localhost:5173
```

Frontend (.env.local in frontend folder):
```
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_FAKE_USER_ID=user_...   # optional for testing without Clerk
```

Note: VITE_API_URL should point to backend base URL. If api.js sets baseURL to include `/api`, use consistent values (avoid double `/api/api`).

## Running locally

Open two terminals.

1) Backend
```bash
# from backend folder
npm install
# ensure .env exists
npm run dev    # or node src/server.js
```

2) Frontend
```bash
# from frontend folder
npm install
# ensure .env.local exists
npm run dev
# open http://localhost:5173
```

## Quick testing with curl

Create a note:
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Seed","content":"seeded","userId":"demo-abc-123"}'
```

List notes:
```bash
curl http://localhost:5000/api/notes
curl "http://localhost:5000/api/notes?userId=demo-abc-123"
```

## Common troubleshooting

- Axios "Network Error": backend not running or CORS/preflight blocked. Check backend console and enable CORS for frontend origin.
- Empty GET []: DB has no documents or userId filter returned no matches. Seed data or remove filter to inspect.
- Clerk message about development keys: informational in dev only.
- Radix Dialog warning: add Dialog.Description or aria-describedby to DialogContent to silence accessibility warning.

## Optional utilities

- Add a seed script (backend/seed.js) to populate sample notes.
- Use Postman / curl / mongosh / MongoDB Compass to inspect DB.

## Deployment notes

- Replace Clerk dev keys with production keys.
- Restrict ALLOWED_ORIGINS in production and use secure environment variables.
- Use proper production build for frontend (vite build) and deploy backend to a hosted Node service with a managed MongoDB instance.

---

This README is a minimal reference for local development and debugging. Adjust paths and scripts to match your repository layout.