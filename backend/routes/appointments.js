const express = require('express');
const Appointment = require('../models/Appointment');
const Notification = require('../models/Notification');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

// Create appointment (MR)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { doctorId, date, time, notes } = req.body;
    const appointment = new Appointment({
      mr: req.user.id,
      doctor: doctorId,
      date,
      time,
      notes
    });
    await appointment.save();

    // Notify doctor
    const notification = new Notification({
      user: doctorId,
      message: `New appointment request from an MR for ${date} at ${time}.`,
      type: 'appointment'
    });
    await notification.save();

    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get appointments for logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'doctor') query = { doctor: req.user.id };
    else if (req.user.role === 'mr') query = { mr: req.user.id };
    
    const appointments = await Appointment.find(query)
      .populate('doctor', 'name email')
      .populate('mr', 'name email')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update appointment status (Doctor)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });

    // Only doctor can approve/reject
    if (appointment.doctor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    appointment.status = status;
    await appointment.save();

    // Notify MR
    const notification = new Notification({
      user: appointment.mr,
      message: `Your appointment request for ${appointment.date} has been ${status}.`,
      type: 'appointment'
    });
    await notification.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
