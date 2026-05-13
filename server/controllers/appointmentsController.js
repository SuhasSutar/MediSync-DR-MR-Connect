import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import MedicalRepresentative from "../models/MedicalRepresentative.js";
import Notification from "../models/Notification.js";
import { isMongoConnected } from "../config/db.js";
import { demoStore } from "../utils/demoStore.js";
import { listToClient, toClient } from "../utils/formatters.js";

export const getAppointments = async (req, res) => {
  if (!isMongoConnected()) {
    return res.json(demoStore.getAppointments());
  }

  const appointments = await Appointment.find()
    .populate("doctor")
    .populate("medicalRepresentative")
    .sort({ date: 1, slot: 1 });

  return res.json(listToClient(appointments));
};

export const createAppointment = async (req, res) => {
  if (!isMongoConnected()) {
    const appointment = demoStore.createAppointment(req.body, req.user);
    return res.status(201).json(appointment);
  }

  const doctor = await Doctor.findById(req.body.doctorId);
  const medicalRepresentative =
    (req.body.medicalRepresentativeId &&
      (await MedicalRepresentative.findById(req.body.medicalRepresentativeId))) ||
    (await MedicalRepresentative.findOne());

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  const appointment = await Appointment.create({
    doctor: doctor._id,
    medicalRepresentative: medicalRepresentative?._id,
    doctorName: doctor.name,
    mrName: medicalRepresentative?.name || "Demo MR",
    title: req.body.title || `${medicalRepresentative?.company || "MR"} visit with ${doctor.name}`,
    date: req.body.date,
    slot: req.body.slot,
    purpose: req.body.purpose,
    productNotes: req.body.productNotes,
    channel: req.body.channel || "In-person",
    location: req.body.location || doctor.hospital,
    priority: req.body.priority || "Normal",
    status: "pending",
    createdBy: req.user?.id
  });

  await Notification.create({
    title: "New appointment request",
    message: `${appointment.mrName} requested ${appointment.slot} with ${appointment.doctorName} on ${appointment.date}.`,
    type: "warning",
    userRole: "doctor",
    appointmentId: appointment._id.toString()
  });

  return res.status(201).json(toClient(appointment));
};

export const updateAppointment = async (req, res) => {
  if (!isMongoConnected()) {
    const appointment = demoStore.updateAppointment(req.params.id, req.body);
    return res.json(appointment);
  }

  const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  if (req.body.status) {
    await Notification.create({
      title: `Appointment ${req.body.status}`,
      message: `${appointment.title} is now ${req.body.status}.`,
      type: req.body.status === "approved" ? "success" : req.body.status === "rejected" ? "danger" : "info",
      userRole: "mr",
      appointmentId: appointment._id.toString()
    });
  }

  return res.json(toClient(appointment));
};
