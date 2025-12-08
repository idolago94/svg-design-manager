import { Design, RectangleItem } from '@svg-manager/shared';

/**
 * Get mouse position relative to canvas in design coordinates
 * @param canvas - HTML Canvas element
 * @param event - Mouse event
 * @param design - Design object with SVG data
 * @returns Object with x and y coordinates in design space, or null if invalid
 */
export const getMousePosition = (
  canvas: HTMLCanvasElement,
  event: MouseEvent,
  design: Design
): { x: number; y: number } | null => {
  if (!design.svgWidth || !design.svgHeight) return null;

  const rect = canvas.getBoundingClientRect();
  const padding = 20;

  // Calculate scale
  const availableWidth = canvas.width - padding * 2;
  const availableHeight = canvas.height - padding * 2;
  const scale = Math.min(
    availableWidth / design.svgWidth,
    availableHeight / design.svgHeight
  );

  // Get mouse position relative to canvas
  const canvasX = event.clientX - rect.left;
  const canvasY = event.clientY - rect.top;

  // Convert to design coordinates (reverse the transformations)
  const designX = (canvasX - padding) / scale;
  const designY = (canvasY - padding) / scale;

  return { x: designX, y: designY };
};

/**
 * Find rectangle at given position
 * @param design - Design object with SVG data
 * @param x - X coordinate in design space
 * @param y - Y coordinate in design space
 * @returns Rectangle item if found, null otherwise
 */
export const getRectangleAtPosition = (
  design: Design,
  x: number,
  y: number
): RectangleItem | null => {
  if (!design.items || design.items.length === 0) return null;

  // Iterate in reverse order to get topmost rectangle
  for (let i = design.items.length - 1; i >= 0; i--) {
    const rect = design.items[i];
    if (
      x >= rect.x &&
      x <= rect.x + rect.width &&
      y >= rect.y &&
      y <= rect.y + rect.height
    ) {
      return rect;
    }
  }

  return null;
};

/**
 * Draw a design on a canvas element
 * @param canvas - HTML Canvas element
 * @param design - Design object with SVG data
 * @param hoveredRect - Optional rectangle to highlight on hover
 */
export const drawDesign = (
  canvas: HTMLCanvasElement,
  design: Design,
  hoveredRect?: RectangleItem | null
): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.error('Could not get canvas context');
    return;
  }

  // Check if design has required data
  if (!design.svgWidth || !design.svgHeight) {
    console.warn('Design missing SVG dimensions');
    return;
  }

  const padding = 20;
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  // Calculate scale to fit design while preserving aspect ratio
  const availableWidth = canvasWidth - padding * 2;
  const availableHeight = canvasHeight - padding * 2;

  const scale = Math.min(
    availableWidth / design.svgWidth,
    availableHeight / design.svgHeight
  );

  // Clear canvas
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Save context state
  ctx.save();

  // Apply transformations (translate for padding, then scale)
  ctx.translate(padding, padding);
  ctx.scale(scale, scale);

  // Draw each rectangle
  if (design.items && design.items.length > 0) {
    design.items.forEach((item) => {
      const isHovered = hoveredRect === item;

      // Draw filled rectangle
      ctx.fillStyle = item.fill;
      ctx.fillRect(item.x, item.y, item.width, item.height);

      // Highlight hovered rectangle with blue stroke
      if (isHovered) {
        ctx.strokeStyle = '#3B82F6'; // Blue color
        ctx.lineWidth = 3 / scale; // Thicker stroke for hover
        ctx.strokeRect(item.x, item.y, item.width, item.height);
      }
      // Highlight out-of-bounds rectangles with red stroke
      else if (item.isOutOfBounds) {
        ctx.strokeStyle = '#EF4444'; // Red color
        ctx.lineWidth = 2 / scale; // Maintain consistent stroke width
        ctx.strokeRect(item.x, item.y, item.width, item.height);
      }
    });
  }

  // Draw canvas border (optional, for visual clarity)
  ctx.strokeStyle = '#D1D5DB'; // Gray color
  ctx.lineWidth = 1 / scale;
  ctx.strokeRect(0, 0, design.svgWidth, design.svgHeight);

  // Restore context state
  ctx.restore();
};

/**
 * Clear a canvas
 * @param canvas - HTML Canvas element
 */
export const clearCanvas = (canvas: HTMLCanvasElement): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
};
