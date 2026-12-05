import { Router } from 'express';
import { askTutor, getChatSession } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/session', protect, getChatSession);
router.post('/ask', protect, askTutor);

export default router;