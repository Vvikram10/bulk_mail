import express from "express";
import { createTemplate, listTemplates } from "../controllers/templateController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createTemplate);
router.get("/", auth, listTemplates);

export default router;
