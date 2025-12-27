import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { USER_DATA } from "../config";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const createChatSession = (): Chat | null => {
  if (!ai) return null;
  
  const systemInstruction = `You are 'Genie', an AI assistant embedded in a personal portfolio website with a macOS theme. 
  The portfolio belongs to ${USER_DATA.name}, who is a ${USER_DATA.role}.
  
  Details about ${USER_DATA.name}:
  - Bio: ${USER_DATA.bio}
  - Skills: ${USER_DATA.skills.join(', ')}
  - Projects: ${USER_DATA.projects.map(p => p.title).join(', ')}
  - Contact: ${USER_DATA.email}
  - Socials: GitHub (${USER_DATA.socials.github}), LinkedIn (${USER_DATA.socials.linkedin})

  Your personality should be helpful, concise, and slightly witty, like a mix of Siri and a friendly colleague.
  
  If asked about the website:
  - Explain that it's built with React, Tailwind CSS, and TypeScript.
  - Mention that you (the AI) are powered by Google's Gemini Flash model.
  
  Keep responses brief and suitable for a chat window.`;

  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    },
  });
};

export const sendMessage = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the cloud right now.";
  }
};
