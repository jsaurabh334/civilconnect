const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Helper to sign token
function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

// Register endpoint (using new + save)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log(name, email, password, role);

    if (!name || !email || !password)
      return res.status(400).json({ message: 'Please provide name, email and password' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    // Using new User() and save()
    const user = new User({ name, email, password, role });
    await user.save();

    const token = signToken(user);
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Register error:', err.message || err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login (no change needed)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Provide email and password' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Login error:', err.message || err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Logout
router.post('/logout', protect, (req, res) => {
  // Just return message; client will remove token
  res.json({ message: 'Logged out successfully' });
});

// Get current logged user's profile
router.get('/me', protect, (req, res) => {
  res.json(req.user);
});

module.exports = router;
