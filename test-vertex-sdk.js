import { GoogleGenAI } from "@google/genai";

async function test(location) {
  console.log(`Testing Gemini SDK with Vertex AI at ${location}...`);
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      vertex: true,
      project: "gen-lang-client-0048466574",
      location: location,
    });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say 'Vertex SDK works' if you see this.",
    });
    console.log(`[${location}] Success! Response:`, response.text);
    return true;
  } catch (error) {
    console.error(`[${location}] Failed:`, error.message || error);
    return false;
  }
}

async function run() {
  const locations = ["us-central1", "europe-west2", "europe-west1", "europe-west9"];
  for (const loc of locations) {
    const success = await test(loc);
    if (success) {
      console.log(`Success with: ${loc}`);
      break;
    }
  }
}

run();
