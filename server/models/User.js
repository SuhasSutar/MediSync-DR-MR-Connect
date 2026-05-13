import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    role: {
      type: String,
      enum: ["admin", "doctor", "mr"],
      default: "admin"
    },
    phone: String,
    department: String,
    location: String,
    avatar: String,
    bio: String
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
