import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import MedicalRepresentative from "../models/MedicalRepresentative.js";
import Appointment from "../models/Appointment.js";
import Notification from "../models/Notification.js";
import Report from "../models/Report.js";
import { buildDemoData } from "./demoData.js";

const withoutId = ({ id, ...item }) => item;

export const seedDatabase = async () => {
  const existingUsers = await User.countDocuments();

  if (existingUsers > 0) {
    return;
  }

  const data = buildDemoData();
  await User.insertMany(data.users.map(withoutId));
  const doctors = await Doctor.insertMany(data.doctors.map(withoutId));
  const mrs = await MedicalRepresentative.insertMany(
    data.medicalRepresentatives.map(withoutId)
  );

  const doctorByName = new Map(doctors.map((doctor) => [doctor.name, doctor._id]));
  const mrByName = new Map(mrs.map((mr) => [mr.name, mr._id]));

  await Appointment.insertMany(
    data.appointments.map(({ id, doctor, medicalRepresentative, ...appointment }) => ({
      ...appointment,
      doctor: doctorByName.get(appointment.doctorName),
      medicalRepresentative: mrByName.get(appointment.mrName)
    }))
  );
  await Notification.insertMany(data.notifications.map(withoutId));
  await Report.insertMany(data.reports.map(withoutId));

  console.log("Seed data inserted");
};
