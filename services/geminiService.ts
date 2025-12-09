import { GoogleGenAI, Type } from "@google/genai";
import { TopicCard } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTopics = async (): Promise<TopicCard[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 4 distinct, futuristic, and interesting technology concepts (e.g., Quantum Computing, Dyson Spheres, Neural Links, Mars Colonization). For each, provide a title, a short 1-sentence description, a prompt to generate an abstract background image, and a neon color hex code.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              imagePrompt: { type: Type.STRING },
              color: { type: Type.STRING },
            },
            required: ["id", "title", "description", "imagePrompt", "color"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as TopicCard[];
    }
    return getFallbackTopics();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return getFallbackTopics();
  }
};

const getFallbackTopics = (): TopicCard[] => [
  {
    id: "1",
    title: "Quantum Realm",
    description: "Exploring the subatomic particles that define reality.",
    imagePrompt: "abstract quantum physics particles glowing blue",
    color: "#06b6d4",
  },
  {
    id: "2",
    title: "Cybernetics",
    description: "The seamless fusion of biology and machine.",
    imagePrompt: "cybernetic implants schematic neon purple",
    color: "#d946ef",
  },
  {
    id: "3",
    title: "Deep Space",
    description: "Voyaging beyond the solar system to unknown worlds.",
    imagePrompt: "nebula deep space stars orange glow",
    color: "#f97316",
  },
  {
    id: "4",
    title: "Eco-Synthesis",
    description: "Technology that grows organically with nature.",
    imagePrompt: "green futuristic plant technology circuit board",
    color: "#22c55e",
  },
];