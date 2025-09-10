import express from "express";
import { listEmails } from "../controllers/emailController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, listEmails);

export default router;
