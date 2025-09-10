import mongoose from "mongoose";

const emailLogSchema = new mongoose.Schema(
  {
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign" },
    to: String,
    subject: String,
    status: { type: String, enum: ["queued", "sent", "failed"], default: "queued" },
    error: String,
  },
  { timestamps: true }
);

export default mongoose.model("EmailLog", emailLogSchema);
