import mongoose from "mongoose";

const doubtSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    subject: { type: String, default: "DSA" },

    status: { type: String, enum: ["open", "answered"], default: "open" },

    isAnonymous: { type: Boolean, default: false },
    aiHint: { type: String, default: "" },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Doubt", doubtSchema);
