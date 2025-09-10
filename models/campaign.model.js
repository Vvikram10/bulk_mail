import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    template: { type: mongoose.Schema.Types.ObjectId, ref: "Template" },
    contacts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Contact" }],
    status: { type: String, enum: ["draft", "sending", "completed"], default: "draft" },
  },
  { timestamps: true }
);

export default mongoose.model("Campaign", campaignSchema);
