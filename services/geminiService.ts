
import { GoogleGenAI, Type } from "@google/genai";
import { ProposalDetails, GeneratedProposal } from "../types";

export const generateProposalContent = async (details: ProposalDetails): Promise<GeneratedProposal> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

  const prompt = `Write a deeply romantic, emotional, and personalized marriage proposal letter and a short poem for my partner.
  - Partner's Name: ${details.partnerName}
  - My Name: ${details.yourName}
  - Where we first met: ${details.firstMetLocation}
  - A favorite memory: ${details.favoriteMemory}
  - Qualities I love about them: ${details.partnerQualities}
  
  The tone should be sincere, poetic, and breathtaking. Use metaphors related to our first meeting or our favorite memory.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          letter: { type: Type.STRING, description: "The full romantic proposal letter." },
          poem: { type: Type.STRING, description: "A 4-6 line poetic verse about our love." }
        },
        required: ["letter", "poem"]
      }
    }
  });

  const text = response.text || "{}";
  const content = JSON.parse(text);

  // Default to a placeholder image since image generation is not supported by this model
  const imageUrl = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop";

  return {
    ...content,
    imageUrl
  };
};
