const mongoose = require('mongoose');

const mrSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: String, required: true },
  territory: { type: String },
  designation: { type: String, default: 'Medical Representative' },
  profileImage: { type: String }
});

module.exports = mongoose.model('MedicalRepresentative', mrSchema);
