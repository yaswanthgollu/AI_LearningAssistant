import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.warn('Warning: GEMINI_API_KEY is not set in .env');
}

// Automatically reads GEMINI_API_KEY from environment variables
export const ai = new GoogleGenAI({});