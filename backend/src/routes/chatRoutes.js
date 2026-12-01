import { Router } from 'express';
import { askTutor } from '../controllers/chatController.js';

const router = Router();

router.post('/ask', askTutor);

export default router;