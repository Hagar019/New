import { GoogleGenAI } from "@google/genai";

async function test() {
  console.log("Testing Gemini SDK with Application Default Credentials (ADC)...");
  
  try {
    // Initialize without apiKey parameter to force ADC or default credentials
    const ai = new GoogleGenAI({});
    
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Say 'ADC works' if you see this.",
    });
    console.log("Success! Response text:", response.text);
  } catch (error) {
    console.error("Gemini SDK call with ADC failed:", error);
  }
}

test();
