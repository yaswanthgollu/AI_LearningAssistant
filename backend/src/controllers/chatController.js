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

    const normalizedMaterialId = materialId || null;
    let session = null;

    if (sessionId) {
      session = await ChatSession.findOne({
        _id: sessionId,
        userId: req.userId,
      });
    } else {
      session = await ChatSession.findOne({
        userId: req.userId,
        materialId: normalizedMaterialId,
      }).sort({ updatedAt: -1 });
    }

    const newMessages = [
      { role: "user", content: question.trim() },
      { role: "assistant", content: reply },
    ];

    if (session) {
      session.level = level;
      session.messages.push(...newMessages);
      await session.save();
    } else {
      session = await ChatSession.create({
        userId: req.userId,
        materialId: normalizedMaterialId,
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
    const filter = {
      userId: req.userId,
      materialId: materialId || null,
    };

    const session = await ChatSession.findOne(filter).sort({ updatedAt: -1 });

    res.json({
      sessionId: session?._id || null,
      messages: session?.messages || [],
    });
  } catch (error) {
    next(error);
  }
}
