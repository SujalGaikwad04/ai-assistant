import { GoogleGenAI } from "@google/genai";

const apikey = "AIzaSyDS9WF_H9DIy8xOOtJD03FZQKZhHAWwcW4";
const genAI = new GoogleGenAI({ apiKey: apikey });

async function run(prompt) {
  try {
    const result = await genAI.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt
    });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't process your request. Please try again.";
  }
}

export default run;
