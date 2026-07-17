import { GoogleGenAI } from "@google/genai";

async function test() {
  const firebaseApiKey = "AIzaSyAeqZabDh8qTLSAnw1anNIz_i63kFt8cgM";
  console.log("Testing with Firebase API Key:", firebaseApiKey);

  try {
    const ai = new GoogleGenAI({
      apiKey: firebaseApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say 'Firebase Key works' if you see this.",
    });

    console.log("Success with Firebase Key! Response:", response.text);
  } catch (error) {
    console.error("Failed with Firebase Key:", error.message || error);
  }
}

test();
