// Filename: src/app.js
// Description: Configures the Express application, sets up middleware,
// and connects the routes.

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors'); // 1. Import the CORS package
const authRoutes = require('./routes/auth.routes');

// --- App Initialization ---
const app = express();

// --- Core Middleware ---

// 2. Add and configure the CORS middleware
// This tells your server to accept requests from your frontend.
// The `credentials: true` option is essential for allowing cookies to be sent.
app.use(cors({
    origin: true, // In production, you'd replace 'true' with your frontend's domain
    credentials: true
}));


app.use(express.json()); // To parse JSON request bodies
app.use(cookieParser()); // To parse cookies from request headers

// --- API Routes ---
app.use('/api/auth', authRoutes);

// --- Welcome Route ---
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Secure Authentication API!',
        apiEndpoints: '/api/auth'
    });
});

module.exports = app;