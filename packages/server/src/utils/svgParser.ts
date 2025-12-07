import { XMLParser } from 'fast-xml-parser';
import fs from 'fs/promises';
import { RectangleItem } from '@svg-manager/shared';

interface ParsedSvgData {
  svgWidth: number;
  svgHeight: number;
  rectangles: RectangleItem[];
}

interface SvgElement {
  '@_width'?: string | number;
  '@_height'?: string | number;
  rect?: RectElement | RectElement[];
}

interface RectElement {
  '@_x'?: string | number;
  '@_y'?: string | number;
  '@_width'?: string | number;
  '@_height'?: string | number;
  '@_fill'?: string;
}

/**
 * Parse SVG file and extract dimensions and rectangles
 */
export const parseSvgFile = async (filePath: string): Promise<ParsedSvgData> => {
  // Read SVG file content
  const svgContent = await fs.readFile(filePath, 'utf-8');

  // Configure XML parser
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
  });

  const parsedXml = parser.parse(svgContent);

  // Extract SVG root element
  const svgElement: SvgElement = parsedXml.svg;

  if (!svgElement) {
    throw new Error('Invalid SVG file: missing <svg> root element');
  }

  // Extract SVG dimensions
  const svgWidth = parseFloat(String(svgElement['@_width'] || '0'));
  const svgHeight = parseFloat(String(svgElement['@_height'] || '0'));

  if (!svgWidth || !svgHeight || svgWidth <= 0 || svgHeight <= 0) {
    throw new Error('Invalid SVG dimensions: width and height must be positive numbers');
  }

  // Extract rectangles
  const rectangles = extractRectangles(svgElement, svgWidth, svgHeight);

  return {
    svgWidth,
    svgHeight,
    rectangles,
  };
};

/**
 * Extract and validate rectangle elements from SVG
 */
const extractRectangles = (
  svgElement: SvgElement,
  svgWidth: number,
  svgHeight: number
): RectangleItem[] => {
  const rectElements = svgElement.rect;

  // No rectangles found
  if (!rectElements) {
    return [];
  }

  // Normalize to array (fast-xml-parser returns single object if only one rect)
  const rectArray = Array.isArray(rectElements) ? rectElements : [rectElements];

  // Parse each rectangle
  return rectArray.map((rect) => {
    const x = parseFloat(String(rect['@_x'] || '0'));
    const y = parseFloat(String(rect['@_y'] || '0'));
    const width = parseFloat(String(rect['@_width'] || '0'));
    const height = parseFloat(String(rect['@_height'] || '0'));
    const fill = String(rect['@_fill'] || '#000000');

    // Check if rectangle is out of bounds
    const isOutOfBounds = x + width > svgWidth || y + height > svgHeight;

    return {
      x,
      y,
      width,
      height,
      fill,
      isOutOfBounds,
    };
  });
};

/**
 * Calculate total area covered by rectangles
 */
export const calculateTotalArea = (rectangles: RectangleItem[]): number => {
  return rectangles.reduce((total, rect) => {
    return total + rect.width * rect.height;
  }, 0);
};

/**
 * Calculate coverage ratio (total rectangle area / canvas area)
 */
export const calculateCoverageRatio = (
  rectangles: RectangleItem[],
  canvasWidth: number,
  canvasHeight: number
): number => {
  const canvasArea = canvasWidth * canvasHeight;

  if (canvasArea === 0) {
    return 0;
  }

  const totalRectArea = calculateTotalArea(rectangles);
  return totalRectArea / canvasArea;
};
