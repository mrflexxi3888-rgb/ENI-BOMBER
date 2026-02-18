
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPayloadSuggestion = async (intensity: number, purpose: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 5 creative, non-harmful, and professional "System Test Notification" message templates for a mobile stress test. 
      The intensity is ${intensity}/100. The test purpose is: ${purpose}. 
      Ensure messages look like technical logs or status updates. Format as a JSON array of strings.`,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["SYSTEM: Stress Test Unit Alpha Active", "PING: Latency Check Result 1ms", "STATUS: All systems operational"];
  }
};

export const analyzeStressPattern = async (stats: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these stress test metrics and provide a brief technical insight (1 sentence): 
      Success: ${stats.sent}, Failed: ${stats.failed}, Speed: ${stats.speed} rpm.`
    });
    return response.text;
  } catch (err) {
    return "Analyzing network throughput and handshake protocols...";
  }
};
