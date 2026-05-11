const express = require('express');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let stats = {};

    if (role === 'doctor') {
      const appointments = await Appointment.find({ doctor: userId });
      stats = {
        totalAppointments: appointments.length,
        pending: appointments.filter(a => a.status === 'pending').length,
        approved: appointments.filter(a => a.status === 'approved').length,
        completed: appointments.filter(a => a.status === 'completed').length,
      };
    } else if (role === 'mr') {
      const appointments = await Appointment.find({ mr: userId });
      stats = {
        totalRequests: appointments.length,
        approved: appointments.filter(a => a.status === 'approved').length,
        rejected: appointments.filter(a => a.status === 'rejected').length,
        pending: appointments.filter(a => a.status === 'pending').length,
      };
    } else if (role === 'admin') {
      const users = await User.find();
      const appointments = await Appointment.find();
      stats = {
        totalUsers: users.length,
        totalDoctors: users.filter(u => u.role === 'doctor').length,
        totalMRs: users.filter(u => u.role === 'mr').length,
        totalAppointments: appointments.length,
      };
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
