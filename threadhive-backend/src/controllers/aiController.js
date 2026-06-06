import { summarizeThread, rephraseText } from "../services/geminiService.js";
import { createAppError } from "../utils/createAppError.js";

// POST /api/ai/summarize
export const summarize = async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    throw createAppError("Title and content are required.", 400);
  }
  const summary = await summarizeThread(title, content);
  res.status(200).json({
    success: true,
    data: { summary },
  });
};

// POST /api/ai/rephrase
export const rephrase = async (req, res) => {
  const { text } = req.body;
  if (!text) {
    throw createAppError("Text is required.", 400);
  }
  const rephrased = await rephraseText(text);
  res.status(200).json({
    success: true,
    data: { rephrased },
  });
};
