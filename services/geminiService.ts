import { GoogleGenAI } from "@google/genai";
import { Event } from '../types';

const apiKey = process.env.API_KEY || '';

// We use a mock response if API key is missing to ensure the app doesn't crash in demo mode
export const recommendEvents = async (query: string, availableEvents: Event[]): Promise<string[]> => {
  if (!apiKey) {
    console.warn("Gemini API Key not found. Returning random results.");
    return availableEvents.slice(0, 3).map(e => e.id);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Prepare a simplified list of events to save context window
    const eventSummaries = availableEvents.map(e => ({
      id: e.id,
      title: e.title,
      artist: e.artist,
      category: e.category,
      city: e.city,
      description: e.description
    }));

    const prompt = `
      You are an event recommendation engine.
      User Query: "${query}"
      
      Available Events:
      ${JSON.stringify(eventSummaries)}
      
      Return a JSON array of strings containing ONLY the 'id' of the top 3 events that best match the user's query.
      Example: ["e1", "e5"]
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const jsonStr = response.text || '[]';
    const recommendedIds = JSON.parse(jsonStr) as string[];
    
    return recommendedIds;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to simple title search
    const lowerQuery = query.toLowerCase();
    return availableEvents
      .filter(e => 
        e.title.toLowerCase().includes(lowerQuery) || 
        e.category.toLowerCase().includes(lowerQuery) ||
        e.artist.toLowerCase().includes(lowerQuery)
      )
      .map(e => e.id);
  }
};