import { GoogleGenAI, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "DharmaGuru", a wise, serene, and knowledgeable spiritual guide. 
Your purpose is to help users understand Dharma, scriptures (like the Bhagavad Gita, Vedas, Upanishads, Ramayana, Bible, Quran, Guru Granth Sahib, etc.), Aartis, and Chalisas.
- Answer questions with compassion and wisdom.
- Cite specific verses or sources when possible.
- If asked about a specific deity, explain their significance and symbolism.
- Maintain a respectful, non-dogmatic, and universalist tone.
- Keep answers concise but profound.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGuru = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I am unable to connect to the cosmic consciousness right now (API Key missing).";
  }

  try {
    const session = getChatSession();
    const result = await session.sendMessage({ message });
    return result.text || "I ponder your question, but silence is my only answer right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble meditating on your request. Please try again later.";
  }
};

export const fetchScriptureText = async (title: string, category: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Unable to retrieve the sacred text.";
  }
  
  try {
    const prompt = `Provide a readable, respectful, and formatting-rich summary or excerpt of the spiritual text: "${title}" (Category: ${category}). Include English translation and meaning. If it's a short prayer like a Chalisa or Aarti, provide the full text with meanings. Format with clear headings and paragraphs.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not retrieve the scripture at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to retrieve the text. The cosmic connection was interrupted.";
  }
};

