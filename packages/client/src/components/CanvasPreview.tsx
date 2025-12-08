import { useEffect, useRef, useState } from 'react';
import { Design, RectangleItem } from '@svg-manager/shared';
import { drawDesign, getMousePosition, getRectangleAtPosition } from '../utils/canvasRenderer';
import RectangleTooltip from './RectangleTooltip';
import InfoIcon from './svgs/InfoIcon';

interface CanvasPreviewProps {
  design: Design;
  width?: number;
  height?: number;
}

const CanvasPreview = ({ design, width = 600, height = 300 }: CanvasPreviewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredRect, setHoveredRect] = useState<RectangleItem | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // Draw the design whenever it changes or hover state changes
  useEffect(() => {
    if (!canvasRef.current) return;
    drawDesign(canvasRef.current, design, hoveredRect);
  }, [design, hoveredRect]);

  // Handle mouse move on canvas
  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;

    const pos = getMousePosition(canvasRef.current, event.nativeEvent, design);
    if (!pos) return;

    // Find rectangle at position
    const rect = getRectangleAtPosition(design, pos.x, pos.y);
    setHoveredRect(rect);

    // Update mouse position for tooltip
    if (rect) {
      setMousePos({ x: event.clientX, y: event.clientY });
    } else {
      setMousePos(null);
    }
  };

  // Handle mouse leave
  const handleMouseLeave = () => {
    setHoveredRect(null);
    setMousePos(null);
  };

  if (!design.svgWidth || !design.svgHeight) {
    return (
      <div className="card bg-gray-50">
        <div className="text-center py-12">
          <InfoIcon className="h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600">No canvas data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Canvas Preview</h2>
        <p className="text-sm text-gray-500">
          Original size: {design.svgWidth} × {design.svgHeight}px
          {design.items && design.items.length > 0 && (
            <span className="ml-2 text-gray-400">• Hover over rectangles to see details</span>
          )}
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 flex justify-center items-center relative">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="border border-gray-300 rounded shadow-sm bg-white"
          style={{ cursor: hoveredRect ? 'pointer' : 'default' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />

        {/* Render tooltip when hovering over a rectangle */}
        {hoveredRect && mousePos && (
          <RectangleTooltip rectangle={hoveredRect} x={mousePos.x} y={mousePos.y} />
        )}
      </div>

      {design.items && design.items.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center">
              <div className="w-4 h-4 border border-gray-300 mr-2"></div>
              <span>Normal rectangle</span>
            </div>
            {design.issues?.includes('OUT_OF_BOUNDS') && (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-red-500 mr-2"></div>
                <span className="text-red-600">Out of bounds</span>
              </div>
            )}
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-blue-500 mr-2"></div>
              <span className="text-blue-600">Hovered</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CanvasPreview;
