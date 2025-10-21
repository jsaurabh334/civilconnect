const express = require('express');
const router = express.Router();
const Shift = require('../models/Shift');
const { protect } = require('../middleware/auth');
const { allowRoles } = require('../middleware/roles');

// Create a shift — any authenticated user
router.post('/', protect, async (req, res) => {
  try {
    const { title, startTime, endTime, assignedTo, notes } = req.body;
    if (!title || !startTime || !endTime) return res.status(400).json({ message: 'title, startTime and endTime are required' });

    const shift = await Shift.create({
      title,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      createdBy: req.user._id,
      assignedTo,
      notes
    });

    res.status(201).json(shift);
  } catch (err) {
    console.error('Create shift error:', err.message || err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all shifts — only admin & supervisor
router.get('/', protect, allowRoles('admin', 'supervisor'), async (req, res) => {
  try {
    const shifts = await Shift.find()
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email role')
      .sort({ createdAt: -1 });
    res.json(shifts);
  } catch (err) {
    console.error('Get shifts error:', err.message || err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get shifts for current user
router.get('/my', protect, async (req, res) => {
  try {
    const shifts = await Shift.find({
      $or: [{ createdBy: req.user._id }, { assignedTo: req.user._id }]
    }).populate('createdBy', 'name').populate('assignedTo', 'name');
    res.json(shifts);
  } catch (err) {
    console.error('Get my shifts error:', err.message || err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
