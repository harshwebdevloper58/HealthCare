const express = require('express');
const router = express.Router();
const User = require('../model/Usermodel');
const { createTokenForUser } = require('../services/authentication');
const getSuggestion = require('../utils/getSuggestion');

// Test route
router.get('/', (req, res) => {
    res.json({ message: "Hello From Harsh" });
});

// Signup route (no cookie)
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    console.log(req.body);
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const user = new User({ name, email, password });
        await user.save();

        res.status(201).json({ success: true, message: `Welcome, ${name}!`, user: { name, email } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Signin route (sends cookie)
router.post('/signin', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const token = createTokenForUser(user);

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 3600000 // 1 hour
        });

        res.status(200).json({ success: true, message: `Welcome back, ${user.name}!`, user: { name: user.name, email } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Symptom route
router.post('/symptho', (req, res) => {
    const { symptoms } = req.body;

    if (!symptoms || !Array.isArray(symptoms)) {
        return res.status(400).json({ message: 'Invalid input' });
    }

    const suggestion = getSuggestion(symptoms);
    res.json({ message: suggestion });
});

module.exports = router;
