import { GoogleGenAI } from "@google/genai";

async function testWithBearer() {
  console.log("Testing Gemini SDK with custom Authorization Bearer header...");
  
  try {
    const ai = new GoogleGenAI({
      apiKey: "dummy", // we set a dummy apiKey so the SDK doesn't complain about missing key
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
          'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`
        }
      }
    });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say 'Custom Bearer works' if you see this.",
    });
    console.log("Success with dummy key + Custom Bearer! Response:", response.text);
    return true;
  } catch (error) {
    console.error("Failed with dummy key + Custom Bearer:", error.message || error);
    return false;
  }
}

async function testWithRealAndBearer() {
  console.log("Testing Gemini SDK with real key + custom Authorization Bearer header...");
  
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
          'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`
        }
      }
    });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say 'Real + Bearer works' if you see this.",
    });
    console.log("Success with real key + Custom Bearer! Response:", response.text);
    return true;
  } catch (error) {
    console.error("Failed with real key + Custom Bearer:", error.message || error);
    return false;
  }
}

async function run() {
  await testWithBearer() || await testWithRealAndBearer();
}

run();
