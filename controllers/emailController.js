import EmailLog from "../models/emaillog.model.js";

export const listEmails = async (req, res) => {
  const logs = await EmailLog.find().sort({ createdAt: -1 });
  res.json(logs);
};
