import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    hospital: { type: String, required: true },
    city: String,
    email: String,
    phone: String,
    rating: { type: Number, default: 4.7 },
    totalMeetings: { type: Number, default: 0 },
    approvalRate: { type: Number, default: 0 },
    availableSlots: [String],
    workingDays: [String],
    avatar: String,
    notes: String
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);
