import { Design } from '@svg-manager/shared';
import WarningIcon from './svgs/WarningIcon';

interface DesignMetadataProps {
  design: Design;
}

const DesignMetadata = ({ design }: DesignMetadataProps) => {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCoverage = (ratio?: number) => {
    if (ratio === undefined || ratio === null) return 'N/A';
    return `${(ratio * 100).toFixed(2)}%`;
  };

  const getStatusBadgeClass = (status: string) => {
    const baseClasses = 'badge';
    switch (status) {
      case 'pending':
        return `${baseClasses} badge-pending`;
      case 'processing':
        return `${baseClasses} badge-processing`;
      case 'completed':
        return `${baseClasses} badge-completed`;
      case 'failed':
        return `${baseClasses} badge-failed`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm font-medium text-gray-500">Filename</dt>
            <dd className="mt-1 text-sm text-gray-900">{design.filename}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Status</dt>
            <dd className="mt-1">
              <span className={getStatusBadgeClass(design.status)}>{design.status}</span>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Created At</dt>
            <dd className="mt-1 text-sm text-gray-900">{formatDate(design.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Updated At</dt>
            <dd className="mt-1 text-sm text-gray-900">{formatDate(design.updatedAt)}</dd>
          </div>
        </dl>
      </div>

      {/* SVG Dimensions */}
      {design.svgWidth && design.svgHeight && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">SVG Dimensions</h2>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-500">Width</dt>
              <dd className="mt-1 text-sm text-gray-900">{design.svgWidth}px</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Height</dt>
              <dd className="mt-1 text-sm text-gray-900">{design.svgHeight}px</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Aspect Ratio</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {design.svgWidth} × {design.svgHeight}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* Metrics */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Metrics</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm font-medium text-gray-500">Rectangle Count</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {design.itemsCount} item{design.itemsCount !== 1 ? 's' : ''}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Coverage Ratio</dt>
            <dd className="mt-1 text-sm text-gray-900">{formatCoverage(design.coverageRatio)}</dd>
          </div>
          {design.svgWidth && design.svgHeight && (
            <div>
              <dt className="text-sm font-medium text-gray-500">Canvas Area</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {(design.svgWidth * design.svgHeight).toLocaleString()} sq px
              </dd>
            </div>
          )}
          {design.coverageRatio !== undefined && design.svgWidth && design.svgHeight && (
            <div>
              <dt className="text-sm font-medium text-gray-500">Covered Area</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {Math.round(
                  design.coverageRatio * design.svgWidth * design.svgHeight
                ).toLocaleString()}{' '}
                sq px
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Issues */}
      {design.issues && design.issues.length > 0 && (
        <div className="card border-red-200 bg-red-50">
          <div className="flex items-start">
            <WarningIcon className="h-6 w-6 text-red-600 mr-3 mt-0.5" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-red-900 mb-2">Issues Detected</h2>
              <ul className="space-y-2">
                {design.issues.map((issue, index) => (
                  <li key={index} className="flex items-center text-sm text-red-800">
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                    <span className="font-medium">{issue}</span>
                    {issue === 'EMPTY' && (
                      <span className="ml-2 text-red-700">- No rectangles found in the SVG</span>
                    )}
                    {issue === 'OUT_OF_BOUNDS' && (
                      <span className="ml-2 text-red-700">
                        - One or more rectangles extend beyond the canvas
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Rectangles List */}
      {design.items && design.items.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Rectangles ({design.items.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Position
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Size
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fill
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {design.items.map((item, index) => (
                  <tr key={index} className={item.isOutOfBounds ? 'bg-red-50' : ''}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      ({item.x}, {item.y})
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {item.width} × {item.height}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm">
                      <div className="flex items-center">
                        <div
                          className="w-6 h-6 rounded border border-gray-300 mr-2"
                          style={{ backgroundColor: item.fill }}
                        ></div>
                        <span className="text-gray-900">{item.fill}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm">
                      {item.isOutOfBounds ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Out of Bounds
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          OK
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DesignMetadata;
