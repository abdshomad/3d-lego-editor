import { GoogleGenAI, Type } from "@google/genai";
import { AIResponseBrick } from "../types";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateStructure = async (prompt: string): Promise<AIResponseBrick[]> => {
  const ai = getAIClient();
  
  const finalPrompt = `
    You are a LEGO architect. Generate a JSON list of bricks to build the following object: "${prompt}".
    Use a 3D coordinate system where y is up (ground is 0). 
    Coordinates should be integers. 
    Keep the structure relatively simple (max 100 bricks).
    Return a JSON object with a "bricks" array.
    Each brick has: x, y, z (integers), color (hex code string), type (optional string "1x1" or "2x2").
    Center the object around 0,0,0.
    Ensure colors are valid hex codes.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: finalPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bricks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.INTEGER },
                  y: { type: Type.INTEGER },
                  z: { type: Type.INTEGER },
                  color: { type: Type.STRING },
                  type: { type: Type.STRING }
                },
                required: ["x", "y", "z", "color"]
              }
            }
          },
          required: ["bricks"]
        }
      }
    });

    const text = response.text;
    if (!text) return [];

    const data = JSON.parse(text);
    return data.bricks || [];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};
