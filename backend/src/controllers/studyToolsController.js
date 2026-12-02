import { generateFlashcards } from "../services/llmService.js";

export async function createFlashcards(req, res, next) {
    try {
        const { topic, level, contextText, count =5} = req.body;
        const flashcards = await generateFlashcards({
            topic,
            level,
            contextText,
            count,
        });
        res.json({ flashcards });
    } catch (error) {
        console.error("Error generating flashcards:", error);
        next(error);
    }
}