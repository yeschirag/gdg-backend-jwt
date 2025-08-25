// Filename: src/controllers/auth.controller.js
// Description: Contains the logic for handling authentication requests.

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory storage for simplicity. In a real application, use a database.
const users = [];

// --- Controller Functions ---

// 1. User Registration
exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            return res.status(409).json({ message: 'Username already taken.' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = { id: users.length + 1, username, password: hashedPassword };
        users.push(newUser);
        console.log('Registered Users:', users);
        res.status(201).json({ message: 'User registered successfully!', userId: newUser.id });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};

// 2. User Login
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }
        const user = users.find(u => u.username === username);
        if (!user) {
            return res.status(401).json({ message: 'Authentication failed: Invalid credentials.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Authentication failed: Invalid credentials.' });
        }
        const payload = { id: user.id, username: user.username };
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000 // 1 hour
        });
        res.status(200).json({ message: 'Logged in successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};

// 3. User Logout
exports.logout = (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully.' });
};

// 4. Access Protected Data
exports.getProtectedData = (req, res) => {
    res.status(200).json({
        message: `Welcome, ${req.user.username}! This is protected information.`,
        userInfo: req.user
    });
};

// 5. Discover the Secret Key
exports.discoverSecret = (req, res) => {
    const { discoveryCredential } = req.body;
    const correctCredential = 'please-reveal-the-secret';

    if (discoveryCredential && discoveryCredential === correctCredential) {
        res.status(200).json({
            message: 'Congratulations! You have discovered the secret.',
            secretKey: process.env.DISCOVERY_SECRET
        });
    } else {
        res.status(403).json({
            message: 'Access to the secret is denied. Correct discovery credential required.'
        });
    }
};
