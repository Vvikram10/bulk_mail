import mongoose from "mongoose";

const templateSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    subject: { type: String, required: true },
    body: { type: String, required: true }, // HTML template
  },
  { timestamps: true }
);

export default mongoose.model("Template", templateSchema);
