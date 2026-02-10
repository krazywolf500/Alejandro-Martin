
import { GoogleGenAI, Type } from "@google/genai";
import { SurpriseMessage } from "./types";

// Initializing the AI client using the provided environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSurprise = async (name: string): Promise<SurpriseMessage> => {
  // Using generateContent for basic text generation tasks
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Escribe una nota de amor excepcionalmente dulce, poética y minimalista para ${name}. 
               El tono debe ser tierno, como un dibujo a mano alzada. 
               Evita clichés genéricos y usa metáforas suaves sobre el sol, las flores o la calma.
               Máximo 3 oraciones muy cortas pero cargadas de sentimiento.
               Incluye un título que parezca escrito en una servilleta.
               IMPORTANTE: No utilices emojis bajo ninguna circunstancia.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Un título breve y juguetón" },
          body: { type: Type.STRING, description: "El mensaje central romántico" },
          signature: { type: Type.STRING, description: "Una despedida íntima" },
        },
        required: ["title", "body", "signature"],
      },
    },
  });

  try {
    // Accessing .text property directly as it returns the string output
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error parsing JSON response", error);
    return {
      title: "Solo para ti",
      body: `Haces que cada día se sienta como un dibujo lleno de colores vibrantes. Eres mi lugar seguro y mi aventura favorita.`,
      signature: "Tu persona especial"
    };
  }
};