import Contact from "../models/contact.model.js";

export const addContact = async (req, res) => {
  try {
    const contact = await Contact.create({ ...req.body, user: req.user._id });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const listContacts = async (req, res) => {
  const contacts = await Contact.find({ user: req.user._id });
  res.json(contacts);
};
