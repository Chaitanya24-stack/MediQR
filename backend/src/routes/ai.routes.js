const express = require("express");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
const MODELS = [
  "gemini-flash-lite-latest",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-3.5-flash"
];
router.post("/food", async (req, res) => {
  try {
    const {
  name,
  age,
  gender,
  height,
  weight,
  bloodGroup,
  disease,
  allergies,
  medications,
} = req.body;

console.log("========== AI REQUEST ==========");
console.log(req.body);
console.log("Age:", age);
console.log("Weight:", weight);
console.log("===============================");

if (!weight) {
  return res.status(400).json({
    success: false,
    message: "Weight is required.",
    received: req.body,
  });
}

    const prompt = `
You are an experienced clinical nutritionist.

Generate a personalized Indian diet plan based on the following patient details.

Patient Details:
Name: ${name || "Not Provided"}
Age: ${age}
Gender: ${gender || "Not Provided"}
Height: ${height || "Not Provided"} cm
Weight: ${weight} kg
Blood Group: ${bloodGroup || "Unknown"}
Disease: ${disease || "None"}
Allergies: ${allergies || "None"}
Medications: ${medications || "None"}

Return ONLY valid JSON.

{
  "breakfast": "",
  "lunch": "",
  "dinner": "",
  "healthySnacks": "",
  "hydration": "",
  "foodsToAvoid": "",
  "lifestyleTips": "",
  "disclaimer": "This recommendation is AI-generated and should not replace professional medical advice."
}

Do not use Markdown, headings, or code fences.

Keep recommendations simple and practical.

Finally add:
"This recommendation is AI-generated and should not replace professional medical advice."
`;

    let response = null;
let lastError = null;

for (const model of MODELS) {
  try {
    console.log(`Trying model: ${model}`);

    response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    console.log(`Success with model: ${model}`);
    break;
  } catch (err) {
    console.error(`Failed with ${model}:`, err.message);
    lastError = err;
  }
}

if (!response) {
  throw lastError;
}

let recommendation;

try {
  recommendation = JSON.parse(response.text);
} catch (err) {
  recommendation = {
    raw: response.text
  };
}

return res.status(200).json({
  success: true,
  recommendation,
});
  } catch (error) {
    console.error("Gemini Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate food recommendation.",
      error: error.message,
    });
  }
});

module.exports = router;