import { generateFlashcards } from "../services/llmService.js";
import { generateQuiz } from "../services/llmService.js";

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

export async function createQuiz(req, res, next) {
    try {
        const { topic, level, contextText, count = 5 } = req.body;
        const quiz = await generateQuiz({
            topic,
            level,
            contextText,
            count,
        });
        res.json({ quiz });
    } catch (error) {
        console.error("Error generating quiz:", error);
        next(error);
    }
}