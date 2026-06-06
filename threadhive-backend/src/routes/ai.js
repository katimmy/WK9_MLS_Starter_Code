import express from "express";
import { summarize, rephrase } from "../controllers/aiController.js";
import authHandler from "../middleware/authHandler.js";

const router = express.Router();

router.post("/summarize", authHandler, summarize);
router.post("/rephrase", authHandler, rephrase);

export default router;
