import { GoogleGenAI } from "@google/genai";

async function test() {
  console.log("Testing Gemini Interactions API...");
  if (!process.env.GEMINI_API_KEY) {
    console.log("GEMINI_API_KEY is not defined!");
    return;
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  try {
    const response = await ai.interactions.create({
      model: "gemini-3.5-flash",
      input: "Say 'Interactions API works' if you see this.",
    });
    console.log("Success! Output:", response.output_text);
  } catch (error) {
    console.error("Interactions API call failed:", error);
  }
}

test();
