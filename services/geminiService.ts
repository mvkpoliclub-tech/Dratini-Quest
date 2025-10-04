import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from '../constants';
import type { PlayerStats, GeminiResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getGameUpdate(
  action: string,
  stats: PlayerStats,
  history: string[]
): Promise<GeminiResponse> {
  const prompt = `
    PREVIOUS STORY:
    ${history.slice(-5).join('\n')}

    CURRENT STATS: ${JSON.stringify({
      pokedexCount: stats.pokedexCount,
      pokeballs: stats.pokeballs,
      artistCred: stats.artistCred,
      muscleMass: stats.muscleMass,
    })}
    EQUIPPED GEAR: ${JSON.stringify(stats.equipped)}
    INVENTORY: ${JSON.stringify(stats.inventory.map(i => i.name))}

    PLAYER ACTION: "${action}"

    Generate the next step of the adventure based on this action.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText) as GeminiResponse;
    return parsedResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get game update from Gemini.");
  }
}
