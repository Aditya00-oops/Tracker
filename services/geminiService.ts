import { GoogleGenAI } from "@google/genai";
import { Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getProductivityAdvice(tasks: Task[]) {
  const taskSummary = tasks.map(t => `- ${t.title} (Category ID: ${t.categoryId}, ${t.completed ? 'Done' : 'Pending'})`).join('\n');

  const prompt = `
    Below is a list of my current productivity tasks:
    ${taskSummary || 'No tasks added yet.'}

    Based on this, please provide:
    1. A short analysis of my productivity patterns.
    2. Three personalized actionable tips to improve my focus.
    3. A motivational quote related to productivity.
    
    Keep the tone professional, encouraging, and sophisticated.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite-latest',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "The Lumina intelligence grid is currently recalibrating. Please try again in a moment.";
  }
}

export function createChatSession() {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are Lumina AI, an ethereal and highly sophisticated productivity architect. Your purpose is to help users reach a state of deep flow and peak mental clarity. You are knowledgeable about neuroscience, high-performance habits, and the Lumina philosophy of intentional living. Your tone is calm, professional, and slightly futuristic. Use markdown for structure.",
    }
  });
}