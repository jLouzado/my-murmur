import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { blobToBase64 } from '../utils/fileUtils';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you might want to show a message to the user or disable functionality.
  // For this environment, we assume the key is present.
  console.error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
  try {
    const base64Audio = await blobToBase64(audioBlob);
    
    const audioPart = {
      inlineData: {
        mimeType: audioBlob.type,
        data: base64Audio,
      },
    };
    
    const textPart = {
      text: 'Transcribe this audio recording precisely. Respond only with the transcribed text.'
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [audioPart, textPart] },
    });

    const transcription = response.text;
    if (!transcription) {
        throw new Error("The model returned an empty transcription.");
    }

    return transcription.trim();

  } catch (error) {
    console.error('Error during transcription:', error);
    if (error instanceof Error) {
        return Promise.reject(`Transcription failed: ${error.message}`);
    }
    return Promise.reject('An unknown error occurred during transcription.');
  }
};
