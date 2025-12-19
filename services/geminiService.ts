
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartSearchRecommendations = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is searching for: "${query}". 
      In Closet app, we combine new and used fashion. 
      Suggest 3 items or categories that might interest a "smart digger" looking for value and rarity. 
      Respond in JSON format with fields: name, reason (why this is a good choice), marketPriceInfo.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              reason: { type: Type.STRING },
              marketPriceInfo: { type: Type.STRING }
            },
            required: ["name", "reason", "marketPriceInfo"]
          }
        }
      }
    });
    
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};

export const getPriceComparisonAnalysis = async (brand: string, name: string, newPrice: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the resale value and market trend for: ${brand} ${name}. 
      New retail price is ${newPrice} KRW. 
      Is this a good investment? Should the user buy new or wait for a used deal?
      Respond with a brief, insightful 2-sentence summary.`,
    });
    return response.text;
  } catch (error) {
    return "Market analysis temporarily unavailable.";
  }
};
