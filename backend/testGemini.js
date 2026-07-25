require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testGemini() {
  try {
    console.log("Testing Gemini API...");
    console.log("API Key Present:", !!process.env.GEMINI_API_KEY);

    const response = await ai.models.generateContent({
      model: "gemini-flash-lite-latest",
      contents: "Hello! Reply with only the word 'Success'.",
    });

    console.log("\n✅ Gemini Response:");
    console.log(response.text);

  } catch (error) {
    console.log("\n❌ Gemini Error:");

    console.dir(error, { depth: null });

    if (error.status) {
      console.log("Status:", error.status);
    }

    if (error.message) {
      console.log("Message:", error.message);
    }

    if (error.stack) {
      console.log("Stack:", error.stack);
    }
  }
}

testGemini();