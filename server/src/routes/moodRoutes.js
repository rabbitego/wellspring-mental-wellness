import { Router } from 'express';
import {
  getMoods,
  getMoodTrends,
  createMood,
  updateMood,
  deleteMood,
} from '../controllers/moodController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);

router.get('/', getMoods);
router.get('/trends', getMoodTrends);
router.post('/', createMood);
router.put('/:id', updateMood);
router.delete('/:id', deleteMood);

export default router;
