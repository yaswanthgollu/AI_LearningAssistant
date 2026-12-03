import { Type } from "@google/genai";
import { ai } from "../config/gemini.js";

const LEVEL_INSTRUCTIONS = {
  eli5: "Explain like I am 5: use simple everyday analogies, avoid heavy jargon, and keep it warm and intuitive.",
  intermediate:
    "Explain clearly at a solid undergraduate/working-learner level with structured headings, examples, and concise takeaways.",
  deep: "Provide a rigorous deep dive: cover edge cases, trade-offs, underlying mechanics, math/code where helpful, and subtle pitfalls.",
};

const MODEL_BY_LEVEL = {
  eli5: "gemini-3.5-flash-lite",
  intermediate: "gemini-3.5-flash-lite",
  deep: "gemini-3.8-flash",
};

export async function generateTutorReply({
  question,
  topic = "General Study",
  level = "intermediate",
  contextText = "",
}) {
  const levelGuide =
    LEVEL_INSTRUCTIONS[level] || LEVEL_INSTRUCTIONS.intermediate;
  const model = MODEL_BY_LEVEL[level] || "gemini-3.5-flash-lite";

  const systemInstruction = `You are an encouraging, clear AI Learning Assistant helping a student master "${topic}".
${levelGuide}
Format responses cleanly with Markdown, code blocks (with language tags), and LaTeX math ($...$ or $$...$$) when relevant.
End with one brief check-for-understanding question or next-step suggestion.`;

  const prompt = contextText
    ? `Study Material Context:\n"""\n${contextText.slice(0, 12000)}\n"""\n\nStudent Question: ${question}`
    : question;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });

  return response.text;
}

export async function generateFlashcards({
  topic = "General Study",
  level = "intermediate",
  contextText = "",
  count = 5,
}) {
  const model = level === "deep" ? "gemini-3.8-flash" : "gemini-3.5-flash-lite";
  const sourceText = contextText.slice(0, 12000);
  const systemInstruction = `Create ${count} concise, high-value study flashcards for "${topic}" at a ${level} level based on the source below. Each card must have a clear "front" prompt/term and a focused "back" explanation.\n\n${sourceText}`;
  const response = await ai.models.generateContent({
    model,
    contents: systemInstruction,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            front: { type: Type.STRING },
            back: { type: Type.STRING },
          },
          required: ["front", "back"],
        },
      },
      temperature: 0.5,
    },
  });
  return JSON.parse(response.text);
}


export async function generateQuiz({
  topic = "General Study",
  level = "intermediate",
  contextText = "",
  count = 5,
}) {
  const model = level === "deep" ? "gemini-3.8-flash" : "gemini-3.5-flash-lite";
  const sourceText = contextText.slice(0, 12000);
  const systemInstruction = `Create ${count} multiple-choice quiz questions for "${topic}" at a ${level} level based on the source below. Each question should have 4 answer options, with one correct answer clearly indicated.\n\n${sourceText}`;
  const response = await ai.models.generateContent({
    model,
    contents: systemInstruction,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            minItems: 4,
            maxItems: 4
          },
          correctIndex: { type: Type.INTEGER },
          explaination: { type: Type.STRING }
        },
        required: ["question", "options", "correctIndex", "explaination"]
      },
    },
    temperature: 0.5,
  },
  });
  return JSON.parse(response.text);
}