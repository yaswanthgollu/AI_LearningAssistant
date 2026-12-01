import { generateTutorReply } from '../services/llmService.js';

export async function askTutor(req, res, next) {
  try {
    const { question, topic, level, contextText } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Question is required.' });
    }

    const reply = await generateTutorReply({
      question: question.trim(),
      topic,
      level,
      contextText,
    });

    res.json({ reply });
  } catch (error) {
    next(error);
  }
}