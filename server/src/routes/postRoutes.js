import { Router } from 'express';
import {
  getPosts,
  createPost,
  toggleLike,
  addComment,
  deletePost,
} from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);

router.get('/', getPosts);
router.post('/', createPost);
router.post('/:id/like', toggleLike);
router.post('/:id/comments', addComment);
router.delete('/:id', deletePost);

export default router;
