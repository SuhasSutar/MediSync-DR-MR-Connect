const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialty: { type: String, required: true },
  hospital: { type: String, required: true },
  experience: { type: Number },
  availability: [{
    day: { type: String }, // e.g., 'Monday'
    slots: [{ type: String }] // e.g., ['09:00 AM', '10:00 AM']
  }],
  bio: { type: String },
  rating: { type: Number, default: 4.5 }
});

module.exports = mongoose.model('Doctor', doctorSchema);
