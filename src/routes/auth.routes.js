// Filename: src/routes/auth.routes.js
// Description: Defines the authentication-related endpoints for the API.

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

// --- Public Routes ---
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// --- Protected Routes ---
// These routes require a valid JWT to be accessed.
router.get('/protected', authenticateToken, authController.getProtectedData);
router.post('/discover-secret', authenticateToken, authController.discoverSecret);

module.exports = router;
