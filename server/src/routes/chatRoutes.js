import { Router } from 'express';
import {
  listSessions,
  createSession,
  getSessionById,
  renameSession,
  deleteSession,
  sendMessage,
} from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);

router.get('/sessions', listSessions);
router.post('/sessions', createSession);
router.get('/sessions/:id', getSessionById);
router.patch('/sessions/:id', renameSession);
router.delete('/sessions/:id', deleteSession);
router.post('/sessions/:id/messages', sendMessage);

export default router;
