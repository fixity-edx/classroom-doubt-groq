import mongoose from "mongoose";

/**
 * Roles:
 * - student: can post/view doubts
 * - teacher: can mark answered, delete resolved
 */
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["student", "teacher"], default: "student" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
