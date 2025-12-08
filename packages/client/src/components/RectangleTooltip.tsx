import { RectangleItem } from '@svg-manager/shared';

interface RectangleTooltipProps {
  rectangle: RectangleItem;
  x: number;
  y: number;
}

const RectangleTooltip = ({ rectangle, x, y }: RectangleTooltipProps) => {
  return (
    <div
      className="absolute z-50 bg-gray-900 text-white text-xs rounded-lg shadow-lg px-3 py-2 pointer-events-none"
      style={{
        left: `${x + 10}px`,
        top: `${y + 10}px`,
      }}
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-4 h-4 rounded border border-gray-300"
            style={{ backgroundColor: rectangle.fill }}
          ></div>
          <span className="font-semibold">{rectangle.fill}</span>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          <span className="text-gray-400">Position:</span>
          <span className="font-medium">({rectangle.x}, {rectangle.y})</span>

          <span className="text-gray-400">Size:</span>
          <span className="font-medium">{rectangle.width} × {rectangle.height}</span>

          <span className="text-gray-400">Area:</span>
          <span className="font-medium">{rectangle.width * rectangle.height} sq px</span>

          <span className="text-gray-400">Status:</span>
          <span className={rectangle.isOutOfBounds ? 'text-red-400 font-medium' : 'text-green-400 font-medium'}>
            {rectangle.isOutOfBounds ? 'Out of Bounds' : 'OK'}
          </span>
        </div>
      </div>

      {/* Tooltip arrow */}
      <div
        className="absolute w-2 h-2 bg-gray-900 transform rotate-45"
        style={{
          left: '-4px',
          top: '8px',
        }}
      ></div>
    </div>
  );
};

export default RectangleTooltip;
