const express = require('express');
const router = express.Router();
const SessionRequest = require('../models/SessionRequest');
const { auth, admin } = require('../middleware/auth');

// User: Submit a session request
router.post('/', auth, async (req, res) => {
  try {
    const { date, timeSlot, description } = req.body;
    
    // Validate required fields
    if (!date || !timeSlot) {
      return res.status(400).json({ 
        success: false,
        message: 'Date and time slot are required.' 
      });
    }

    const session = new SessionRequest({
      user: req.user.id,
      date: new Date(date),
      timeSlot,
      description: description || '',
      status: 'Pending'
    });

    await session.save();
    
    // Populate user details for the response
    await session.populate('user', 'name email');
    
    res.status(201).json({
      success: true,
      data: session
    });
  } catch (err) {
    console.error('Error creating session:', err);
    res.status(500).json({ 
      success: false,
      message: 'Server error while creating session request.'
    });
  }
});

// User: Get own session requests
router.get('/user', auth, async (req, res) => {
  try {
    const sessions = await SessionRequest.find({ user: req.user.id })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
      
    res.json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (err) {
    console.error('Error fetching user sessions:', err);
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching session requests.'
    });
  }
});

// Admin: Get all session requests
router.get('/', [auth, admin], async (req, res) => {
  try {
    const sessions = await SessionRequest.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
      
    res.json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (err) {
    console.error('Error fetching all sessions:', err);
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching all session requests.'
    });
  }
});

// Admin: Update session request (status, counselor, meetingLink)
router.patch('/:id', [auth, admin], async (req, res) => {
  try {
    const { status, counselor, meetingLink } = req.body;
    const updateFields = {};
    
    // Only include fields that are provided in the request
    if (status) updateFields.status = status;
    if (counselor) updateFields.counselor = counselor;
    if (meetingLink) updateFields.meetingLink = meetingLink;
    
    // If no valid fields to update
    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields to update.'
      });
    }
    
    const session = await SessionRequest.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).populate('user', 'name email');
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found.'
      });
    }
    
    res.json({
      success: true,
      data: session
    });
  } catch (err) {
    console.error('Error updating session:', err);
    
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while updating session.'
    });
  }
});

module.exports = router;