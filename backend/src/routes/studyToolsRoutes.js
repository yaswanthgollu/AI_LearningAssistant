import { Router } from "express";
import { createFlashcards, createQuiz } from "../controllers/studyToolsController.js";
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post("/flashcards", protect, createFlashcards);
router.post("/quiz", protect, createQuiz);

export default router;
