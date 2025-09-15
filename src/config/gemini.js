import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

// Replace with your Gemini API key
const API_KEY = "AIzaSyD5dAYxJ8FoNYLEMamDraFm6R8JoV8wgtU";
const MODEL_NAME = "gemini-2.5-pro";

// Set to true for development (will use mock responses)
const USE_MOCK = true;

async function runChat(prompt) {
  if (!prompt || typeof prompt !== "string" || prompt.trim() === "") {
    throw new Error("Prompt must be a non-empty string.");
  }

  // MOCK block
  if (USE_MOCK) {
    console.log("⚡️Using mock data instead of calling Gemini API.");
    return `Mock answer to: "${prompt}"`;
  }

  // REAL Gemini block (only runs if USE_MOCK = false)
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const generationConfig = {
    temperature: 0.9,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings,
    });

    const response = result.response;
    const text = await response.text();
    console.log("Gemini Response:", text);
    return text;
  } catch (error) {
    console.error("Error in runChat:", error);
    throw error;
  }
}

export default runChat;
