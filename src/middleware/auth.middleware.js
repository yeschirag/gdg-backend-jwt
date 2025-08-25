// Filename: src/middleware/auth.middleware.js
// Description: Middleware for verifying JWT tokens to protect routes.

const jwt = require('jsonwebtoken');

/**
 * @description Middleware to verify JWT token from cookies.
 */
const authenticateToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        // 401 Unauthorized: The request lacks valid authentication credentials.
        return res.status(401).json({ message: 'Access Denied: No token provided.' });
    }

    try {
        // Verify the token using the secret key from environment variables
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded; // Attach user payload to the request
        next(); // Proceed to the next middleware or route handler
    } catch (error) {
        // 403 Forbidden: The server understood the request but refuses to authorize it.
        return res.status(403).json({ message: 'Access Denied: Invalid token.' });
    }
};

module.exports = { authenticateToken };
