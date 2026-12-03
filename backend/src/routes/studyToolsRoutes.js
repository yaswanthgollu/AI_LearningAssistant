import { Router } from "express";
import { createFlashcards } from "../controllers/studyToolsController.js";
import { createQuiz } from "../controllers/studyToolsController.js";

const router = Router();

router.post("/flashcards", createFlashcards);
router.post("/quiz", createQuiz);

export default router;
