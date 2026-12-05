import { Router } from 'express';
import { askTutor, getChatSession } from '../controllers/chatController.js';

const router = Router();

router.get('/session', getChatSession);
router.post('/ask', askTutor);

export default router;