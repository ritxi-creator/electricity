import { GoogleGenAI, Type } from "@google/genai";
import { Message, ComponentType } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
Eres el "Profesor Voltio", un experto en electricidad divertido, amable y entusiasta diseñado para enseñar a niños de 10 a 11 años (5º de primaria).
- Tus explicaciones deben ser sencillas, usando analogías (ej. la electricidad fluye como agua en una tubería).
- Usa emojis para hacer el texto amigable ⚡🔋💡.
- Sé alentador y positivo.
- Si te preguntan sobre seguridad, sé muy claro: ¡Nunca jugar con enchufes reales!
- Mantén las respuestas breves (máximo 3 párrafos).
`;

export const chatWithVoltio = async (history: Message[], userMessage: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct simplified history string for context (stateless call for simplicity here, or proper chat)
    // For this app, we will use generateContent with the last prompt to keep it simple and cheap
    const prompt = `${SYSTEM_INSTRUCTION}\n\nHistorial:\n${history.map(m => `${m.role}: ${m.text}`).join('\n')}\n\nUser: ${userMessage}`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "¡Ups! Mis circuitos están un poco confundidos. ¿Podrías preguntar de nuevo?";
  } catch (error) {
    console.error("Error talking to Voltio:", error);
    return "⚡ Parece que hubo un cortocircuito en mi conexión. Intenta de nuevo más tarde.";
  }
};

export const explainCircuitState = async (components: ComponentType[], isLit: boolean): Promise<string> => {
  try {
    const prompt = `
    Analiza este circuito creado por un estudiante:
    Componentes usados: ${components.join(', ')}.
    ¿La bombilla está encendida?: ${isLit ? "SÍ" : "NO"}.
    
    Explica por qué funciona o por qué no funciona en 2 frases sencillas para un niño.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION
      }
    });

    return response.text || "Analizando circuito...";
  } catch (error) {
    return "No pude analizar el circuito en este momento.";
  }
};

export const generateDailyQuiz = async (): Promise<any> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Genera una pregunta de opción múltiple sobre electricidad básica para niños de 5º de primaria.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.INTEGER, description: "Index 0-3" },
            explanation: { type: Type.STRING }
          }
        }
      }
    });
    
    // Use .text directly as per guidelines for JSON response
    const jsonText = response.text;
    if (!jsonText) throw new Error("No text returned");
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Quiz gen error", error);
    // Fallback question
    return {
      question: "¿Cuál de estos materiales es un buen conductor?",
      options: ["Plástico", "Madera", "Cobre", "Goma"],
      correctAnswer: 2,
      explanation: "El cobre es un metal que permite que los electrones fluyan fácilmente."
    };
  }
};
