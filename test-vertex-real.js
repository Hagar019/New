const projectId = "gen-lang-client-0048466574";

async function test(location) {
  const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/gemini-2.5-flash:generateContent`;
  console.log(`Testing Vertex AI at ${location}:`, url);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GEMINI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: "Hello! Say 'Vertex is working' if you see this." }]
          }
        ]
      })
    });

    const data = await response.json();
    console.log(`[${location}] Status:`, response.status);
    console.log(`[${location}] Body:`, JSON.stringify(data, null, 2));
    return response.status === 200;
  } catch (error) {
    console.error(`[${location}] Call failed:`, error);
    return false;
  }
}

async function run() {
  const locations = ["us-central1", "europe-west2", "europe-west1", "europe-west9"];
  for (const loc of locations) {
    const success = await test(loc);
    if (success) {
      console.log(`Success with location: ${loc}`);
      break;
    }
  }
}

run();
