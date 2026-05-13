import mongoose from "mongoose";

const medicalRepresentativeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    company: { type: String, required: true },
    territory: String,
    email: String,
    phone: String,
    products: [String],
    monthlyMeetings: { type: Number, default: 0 },
    successRate: { type: Number, default: 0 },
    avatar: String
  },
  { timestamps: true }
);

export default mongoose.model("MedicalRepresentative", medicalRepresentativeSchema);
