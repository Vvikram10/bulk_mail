import express from "express";
import { createCampaign, sendCampaign } from "../controllers/campaignController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createCampaign);
router.post("/send", auth, sendCampaign);

export default router;
