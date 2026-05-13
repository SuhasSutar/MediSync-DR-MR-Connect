import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["success", "info", "warning", "danger"],
      default: "info"
    },
    userRole: {
      type: String,
      enum: ["admin", "doctor", "mr", "all"],
      default: "all"
    },
    read: { type: Boolean, default: false },
    appointmentId: String
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
