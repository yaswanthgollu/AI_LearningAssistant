import { Router } from "express";
import { createFlashcards } from "../controllers/studyToolsController.js";

const router = Router();

router.post("/flashcards", createFlashcards);

export default router;
