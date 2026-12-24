import { Router } from 'express';
import { getResources, getResourceBySlugOrId } from '../controllers/resourceController.js';

const router = Router();

router.get('/', getResources);
router.get('/:slugOrId', getResourceBySlugOrId);

export default router;
