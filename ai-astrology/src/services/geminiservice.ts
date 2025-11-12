import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");

export async function getHoroscope(sign: string, timeframe: string): Promise<string> {
  const prompt = `Generate a ${timeframe} horoscope for the zodiac sign ${sign}, including mood, love, career and health.`;
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

// Use this function inside your component with useState/useEffect etc.
