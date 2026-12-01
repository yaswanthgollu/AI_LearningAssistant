import { ai } from "../config/gemini.js";

const LEVEL_INSTRUCTIONS = {
  eli5: "Explain like I am 5: use simple everyday analogies, avoid heavy jargon, and keep it warm and intuitive.",
  intermediate:
    "Explain clearly at a solid undergraduate/working-learner level with structured headings, examples, and concise takeaways.",
  deep: "Provide a rigorous deep dive: cover edge cases, trade-offs, underlying mechanics, math/code where helpful, and subtle pitfalls.",
};

// Route Deep Dive to Gemini 3.8 Flash for maximum reasoning,
// and ELI5/Standard to Gemini 3.5 Flash-Lite for fast responses & high free quota.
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
