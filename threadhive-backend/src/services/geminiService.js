import { GoogleGenerativeAI } from "@google/generative-ai";
import { createAppError } from "../utils/createAppError.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const summarizeThread = async (title, content) => {
  if (!process.env.GEMINI_API_KEY) {
    throw createAppError("Gemini API key is not configured.", 500);
  }
  const prompt = `Summarize the following thread in 2-3 concise sentences:\n\nTitle: ${title}\n\nContent: ${content}`;
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const rephraseText = async (text) => {
  if (!process.env.GEMINI_API_KEY) {
    throw createAppError("Gemini API key is not configured.", 500);
  }
  const prompt = `Rephrase the following text to be clearer and more engaging while keeping the same meaning. Return only the rephrased text, no explanations:\n\n${text}`;
  const result = await model.generateContent(prompt);
  return result.response.text();
};
