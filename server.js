const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===================== BONUS: Custom Middleware to Log Requests =====================
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// ===================== JSON Parsing =====================
app.use(express.json());

// ===================== Serve Static HTML at / =====================
app.use(express.static('public'));

// ===================== ROUTES =====================

// GET / → "My Week 2 API!" (served via static index.html)
app.get('/', (req, res) => {
    // Static middleware already handles this, but we keep the route for clarity
    res.send('My Week 2 API!');
});

// POST /user → Accepts {name, email}; responds "Hello, [name]!" with 400 error handling
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Missing name or email data' });
    }

    res.send(`Hello, ${name}!`);
});

// GET /user/:id → "User [id] profile"
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`);
});

// ===================== START SERVER =====================
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📂 Static HTML served at http://localhost:${PORT}/`);
});