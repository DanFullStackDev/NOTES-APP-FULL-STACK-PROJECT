const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const notesRouter = require('./routes/notes');

dotenv.config();

const app = express();
connectDB();

// allow ALLOWED_ORIGINS (comma-separated) or allow all in dev when not set
const raw = process.env.ALLOWED_ORIGINS;
const allowedOrigins = raw ? raw.split(',').map(s => s.trim()) : true;

app.use(cors({
  origin: (origin, cb) => {
    if (allowedOrigins === true) return cb(null, true); // allow all (dev)
    if (!origin) return cb(null, true); // non-browser requests (curl/postman)
    if (allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('CORS not allowed'));
  },
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  credentials: true,
}));

// simple request logger (helps debug preflight)
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url, 'origin=', req.headers.origin || 'none');
  next();
});

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Welcome to the Notes API');
});
app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server/API is running on port ${PORT}`);
});