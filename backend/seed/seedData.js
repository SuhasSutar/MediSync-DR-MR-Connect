const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const MR = require('../models/MR');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Doctor.deleteMany({});
    await MR.deleteMany({});

    // Create Admin
    const admin = new User({
      name: 'Suhas Sutar',
      email: 'suhas.sutar@hotmail.com',
      password: '123456',
      role: 'admin'
    });
    await admin.save();

    // Create Doctors
    const doctorData = [
      { name: 'Dr. Jonathan Aris', email: 'jonathan@medisync.com', specialty: 'Cardiology', hospital: 'City General' },
      { name: 'Dr. Sarah Jenkins', email: 'sarah@medisync.com', specialty: 'Neurology', hospital: 'Metro Health' },
      { name: 'Dr. Michael Chen', email: 'michael@medisync.com', specialty: 'Pediatrics', hospital: 'St. Judes' }
    ];

    for (let d of doctorData) {
      const user = new User({ name: d.name, email: d.email, password: 'password123', role: 'doctor' });
      await user.save();
      const doctor = new Doctor({
        user: user._id,
        specialty: d.specialty,
        hospital: d.hospital,
        experience: 10,
        availability: [
          { day: 'Monday', slots: ['09:00 AM', '10:00 AM', '11:00 AM'] },
          { day: 'Wednesday', slots: ['02:00 PM', '03:00 PM', '04:00 PM'] }
        ]
      });
      await doctor.save();
    }

    // Create MRs
    const mrData = [
      { name: 'John Doe', email: 'john@pharma.com', company: 'PharmaCorp Global' },
      { name: 'Jane Smith', email: 'jane@biotech.com', company: 'BioTech Solutions' }
    ];

    for (let m of mrData) {
      const user = new User({ name: m.name, email: m.email, password: 'password123', role: 'mr' });
      await user.save();
      const mr = new MR({
        user: user._id,
        company: m.company,
        territory: 'East Region'
      });
      await mr.save();
    }

    console.log('Seed data inserted successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
