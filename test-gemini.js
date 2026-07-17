import { GoogleGenAI } from "@google/genai";

const originalFetch = globalThis.fetch;
globalThis.fetch = function (url, init) {
  console.log("\n--- INTERCEPTED FETCH ---");
  console.log("URL:", url.toString());
  console.log("Method:", init?.method);
  console.log("Headers:", init?.headers ? Object.fromEntries(new Headers(init.headers).entries()) : {});
  console.log("-------------------------\n");
  return originalFetch.apply(this, arguments);
};

async function test9() {
  console.log("=== Test 9: Patched Vertex AI with Authorization Bearer (AQ. token) ===");
  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project: "ais-europe-west2-051fecdc7bb94",
      location: "europe-west2",
    });
    
    // Replace the internal auth handler so that it sets the Bearer token instead of x-goog-api-key
    ai.apiClient.clientOptions.auth = {
      addAuthHeaders: async (headers, url) => {
        headers.append("Authorization", `Bearer ${process.env.GEMINI_API_KEY}`);
      }
    };
    
    // In Vertex AI, we can use gemini-2.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say hello",
    });
    console.log("Success 9:", response.text);
  } catch (err) {
    console.error("Failed 9:", err.message || err);
  }
}

test9();
