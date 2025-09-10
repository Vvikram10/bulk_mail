import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    email: { type: String, required: true },
    company: String,
    meta: Object,
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
