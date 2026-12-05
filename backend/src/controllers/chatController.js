import ChatSession from "../models/ChatSession.js";
import { generateTutorReply } from "../services/llmService.js";

export async function askTutor(req, res, next) {
  try {
    const {
      question,
      topic = "General Study",
      level = "intermediate",
      contextText = "",
      materialId = null,
      sessionId = null,
    } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Question is required." });
    }

    const reply = await generateTutorReply({
      question: question.trim(),
      topic,
      level,
      contextText,
    });

    let session = null;

    if (sessionId) {
      // If sessionId is provided, fetch the existing session from the database
      session = await ChatSession.findById(sessionId);
    } else if (materialId) {
      // If materialId is provided, create a new session for that material
      session = await ChatSession.create({ materialId });
    }

    const newMessages = [
      { role: "user", content: question.trim() },
      { role: "assistant", content: reply },
    ];

    if (session) {
      session.level = level; // Update the level if provided
      session.messages.push(...newMessages);
      await session.save();
    } else {
      // If no session exists, create a new one without materialId
      session = await ChatSession.create({
        materialId: materialId || null,
        level,
        messages: newMessages,
      });
    }

    res.json({
      reply,
      sessionId: session._id,
      messages: session.messages,
    });
  } catch (error) {
    next(error);
  }
}

export async function getChatSession(req, res, next) {
  try {
    const { materialId } = req.query;
    const filter = materialId ? { materialId } : { materialId: null }; // If no materialId is provided, fetch sessions without a materialId
    const session = await ChatSession.findOne(filter).sort({ updatedAt: -1 }); // Get the latest session

    res.json({
      sessionId: session?._id || null,
      messages: session?.messages || [],
    });
  } catch (error) {
    next(error);
  }
}
