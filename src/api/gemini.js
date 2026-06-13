// Problem it solves: Handles the fetch call to the Gemini API, constructing the prompt with the user's inputs and ensuring a structured JSON response is returned.

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export const generateMealPlan = async ({ diet, people, budget, dayType }) => {
  const apiKey = import.meta.env.VITE_GEMINI_KEY;
  if (!apiKey) {
    throw new Error("API key is missing. Please check your .env file.");
  }

  const prompt = `
You are a helpful cooking assistant. The user needs a daily cooking to-do list.
Details:
- Dietary Preference: ${diet}
- Number of People: ${people}
- Budget: ${budget} INR
- Day Type: ${dayType}

Based on these details, please provide a JSON response with the following structure:
{
  "mealPlan": {
    "breakfast": { "name": "...", "description": "...", "ingredients": ["...", "..."] },
    "lunch": { "name": "...", "description": "...", "ingredients": ["...", "..."] },
    "dinner": { "name": "...", "description": "...", "ingredients": ["...", "..."] }
  },
  "groceryList": [
    { "item": "...", "quantity": "..." }
  ],
  "substitutions": [
    { "original": "...", "substitute": "...", "reason": "..." }
  ],
  "budgetFeasibility": {
    "fitsBudget": true/false,
    "estimatedCost": "...",
    "reasoning": "..."
  }
}

Respond ONLY with valid JSON. No markdown formatting like \`\`\`json.
`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          response_mime_type: "application/json"
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData?.error?.message || "Failed to fetch from Gemini API");
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    return JSON.parse(resultText);

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};
