import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PitchData, ExpertiseLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const taskSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    description: { type: Type.STRING, description: "A concrete, actionable task description." },
    expertise: { 
      type: Type.STRING, 
      enum: [ExpertiseLevel.BEGINNER, ExpertiseLevel.INTERMEDIATE, ExpertiseLevel.ADVANCED],
      description: "The level of expertise required for this task."
    }
  },
  required: ["description", "expertise"]
};

const pitchSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A catchy title for the pitch." },
    intro: { type: Type.STRING, description: "A compelling hook and introduction to the concept." },
    rationale: { type: Type.STRING, description: "Real-world market rationale, explaining why this is viable now." },
    methods: { type: Type.STRING, description: "Strategic methods and execution plan." },
    cautions: { type: Type.STRING, description: "Potential risks, cautions, and mitigation strategies." },
    tasks: {
      type: Type.ARRAY,
      items: taskSchema,
      description: "A list of at least 10 implementation tasks broken down by expertise."
    }
  },
  required: ["title", "intro", "rationale", "methods", "cautions", "tasks"]
};

export const generatePitch = async (topic: string): Promise<PitchData> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a comprehensive professional pitch deck structure for the following topic: "${topic}". 
      
      The output must include:
      1. Intro: A strong executive summary.
      2. Rationale: Why this works in the REAL WORLD right now. Focus on market timing and user needs.
      3. Methods: How this will be built or executed.
      4. Cautions: What to watch out for (risks).
      5. Tasks: A detailed list of actionable steps to build this, tagged by expertise level.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: pitchSchema,
        systemInstruction: "You are a world-class Product Manager and Venture Capital Strategist. You generate concise, high-impact pitch data.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);
    
    // Enrich with IDs for React keys
    data.tasks = data.tasks.map((t: any, i: number) => ({
      ...t,
      id: `task-${i}`
    }));

    return data as PitchData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};