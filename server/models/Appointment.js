import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    medicalRepresentative: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicalRepresentative"
    },
    doctorName: { type: String, required: true },
    mrName: { type: String, required: true },
    title: { type: String, required: true },
    date: { type: String, required: true },
    slot: { type: String, required: true },
    purpose: String,
    productNotes: String,
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed"],
      default: "pending"
    },
    channel: { type: String, enum: ["In-person", "Video call"], default: "In-person" },
    location: String,
    priority: { type: String, enum: ["Low", "Normal", "High"], default: "Normal" },
    createdBy: { type: String, default: "demo" }
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
