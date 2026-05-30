const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../User');

const router = express.Router();

function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET environment variable is required');
    }
    return secret;
}

function buildAuthResponse(user) {
    const token = jwt.sign(
        { userId: user._id, isAdmin: user.isAdmin },
        getJwtSecret(),
        { expiresIn: '1d' }
    );

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
        }
    };
}

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        res.status(201).json(buildAuthResponse(newUser));
    } catch (err) {
        if (err.message === 'JWT_SECRET environment variable is required') {
            console.error(err.message);
            return res.status(500).json({ message: 'Server configuration error' });
        }
        console.error('Register error:', err);
        res.status(500).json({ message: 'Registration failed' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        res.json(buildAuthResponse(user));
    } catch (err) {
        if (err.message === 'JWT_SECRET environment variable is required') {
            console.error(err.message);
            return res.status(500).json({ message: 'Server configuration error' });
        }
        console.error('Login error:', err);
        res.status(500).json({ message: 'Login failed' });
    }
});

module.exports = router;
