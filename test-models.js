async function test(apiVersion, model) {
  const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${model}:generateContent`;
  console.log(`Testing ${apiVersion} ${model}...`);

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
            parts: [{ text: "Hi" }]
          }
        ]
      })
    });

    const data = await response.json();
    console.log(`[${apiVersion} ${model}] Status:`, response.status);
    if (response.status === 200) {
      console.log(`[${apiVersion} ${model}] Response:`, data.candidates?.[0]?.content?.parts?.[0]?.text);
      return true;
    } else {
      console.log(`[${apiVersion} ${model}] Error reason:`, data.error?.details?.[0]?.reason || data.error?.message);
      return false;
    }
  } catch (error) {
    console.error(`[${apiVersion} ${model}] Failed:`, error);
    return false;
  }
}

async function run() {
  const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-1.0-pro"];
  const versions = ["v1beta", "v1"];
  for (const ver of versions) {
    for (const mod of models) {
      const success = await test(ver, mod);
      if (success) {
        console.log(`SUCCESS WITH: ${ver} ${mod}`);
        return;
      }
    }
  }
}

run();
