import { Request, Response, NextFunction } from 'express';
import { Design } from '../models/Design';
import { createError } from '../middleware/errorHandler';
import { ApiResponse, UploadResponse } from '@svg-manager/shared';
import { processSvgDesign } from '../services/svgProcessor';

/**
 * Upload SVG file and create initial design record
 * POST /api/designs/upload
 */
export const uploadDesign = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      throw createError('No file uploaded', 400);
    }

    const { filename, path: filePath } = req.file;

    // Create initial design record with 'pending' status
    const design = await Design.create({
      filename,
      status: 'pending',
      rawSvgPath: filePath,
      items: [],
      itemsCount: 0,
      issues: [],
    });

    const response: ApiResponse<UploadResponse> = {
      success: true,
      data: {
        design: design.toObject(),
        message: 'File uploaded successfully. Processing will begin shortly.',
      },
    };

    res.status(201).json(response);

    // Process SVG asynchronously (don't wait for completion)
    processSvgDesign(design._id.toString()).catch((error) => {
      console.error('Error processing SVG:', error);
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all designs
 * GET /api/designs
 */
export const getAllDesigns = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const designs = await Design.find()
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: {
        designs,
        total: designs.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single design by ID
 * GET /api/designs/:id
 */
export const getDesignById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    const design = await Design.findById(id).lean();

    if (!design) {
      throw createError('Design not found', 404);
    }

    res.json({
      success: true,
      data: {
        design,
      },
    });
  } catch (error) {
    next(error);
  }
};
