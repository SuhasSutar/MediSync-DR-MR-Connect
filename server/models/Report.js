import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    ownerRole: {
      type: String,
      enum: ["admin", "doctor", "mr", "all"],
      default: "all"
    },
    period: String,
    status: { type: String, enum: ["Ready", "Draft"], default: "Ready" },
    metrics: [
      {
        label: String,
        value: String
      }
    ],
    generatedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Report", reportSchema);
