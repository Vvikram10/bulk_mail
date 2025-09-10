import Template from "../models/template.model.js";

export const createTemplate = async (req, res) => {
  try {
    const template = await Template.create({ ...req.body, user: req.user._id });
    res.json(template);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const listTemplates = async (req, res) => {
  const templates = await Template.find({ user: req.user._id });
  res.json(templates);
};
