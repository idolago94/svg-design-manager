import { Router } from 'express';
import { uploadSingle } from '../middleware/upload';
import {
  uploadDesign,
  getAllDesigns,
  getDesignById,
} from '../controllers/designController';

const router = Router();

/**
 * POST /api/designs/upload
 * Upload an SVG file
 */
router.post('/upload', uploadSingle, uploadDesign);

/**
 * GET /api/designs
 * Get all designs
 */
router.get('/', getAllDesigns);

/**
 * GET /api/designs/:id
 * Get single design by ID
 */
router.get('/:id', getDesignById);

export default router;
