import express from "express";
import { addContact, listContacts } from "../controllers/contactController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, addContact);
router.get("/", auth, listContacts);

export default router;
