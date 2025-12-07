import { Design } from '../models/Design';
import {
  parseSvgFile,
  calculateCoverageRatio,
} from '../utils/svgParser';
import { IssueType } from '@svg-manager/shared';

/**
 * Process an SVG file and update the design in the database
 */
export const processSvgDesign = async (designId: string): Promise<void> => {
  try {
    // Find the design
    const design = await Design.findById(designId);

    if (!design) {
      throw new Error(`Design not found: ${designId}`);
    }

    // Update status to processing
    design.status = 'processing';
    await design.save();

    // Parse SVG file
    const { svgWidth, svgHeight, rectangles } = await parseSvgFile(design.rawSvgPath!);

    // Calculate metrics
    const itemsCount = rectangles.length;
    const coverageRatio = calculateCoverageRatio(rectangles, svgWidth, svgHeight);

    // Detect issues
    const issues: IssueType[] = [];

    // EMPTY issue: no rectangles
    if (itemsCount === 0) {
      issues.push('EMPTY');
    }

    // OUT_OF_BOUNDS issue: any rectangle exceeds canvas bounds
    const hasOutOfBounds = rectangles.some((rect) => rect.isOutOfBounds);
    if (hasOutOfBounds) {
      issues.push('OUT_OF_BOUNDS');
    }

    // Update design with processed data
    design.svgWidth = svgWidth;
    design.svgHeight = svgHeight;
    design.items = rectangles;
    design.itemsCount = itemsCount;
    design.coverageRatio = coverageRatio;
    design.issues = issues;
    design.status = 'completed';

    await design.save();

    console.log(`✅ Successfully processed design: ${design.filename}`);
    console.log(`   - Items: ${itemsCount}`);
    console.log(`   - Coverage: ${(coverageRatio * 100).toFixed(2)}%`);
    console.log(`   - Issues: ${issues.length > 0 ? issues.join(', ') : 'None'}`);
  } catch (error) {
    // Update design status to failed
    const design = await Design.findById(designId);
    if (design) {
      design.status = 'failed';
      await design.save();
    }

    console.error(`❌ Failed to process design ${designId}:`, error);
    throw error;
  }
};

/**
 * Process all pending designs
 */
export const processPendingDesigns = async (): Promise<void> => {
  const pendingDesigns = await Design.find({ status: 'pending' });

  console.log(`📋 Found ${pendingDesigns.length} pending design(s) to process`);

  for (const design of pendingDesigns) {
    try {
      await processSvgDesign(design._id.toString());
    } catch (error) {
      console.error(`Failed to process design ${design._id}:`, error);
      // Continue processing other designs
    }
  }
};
