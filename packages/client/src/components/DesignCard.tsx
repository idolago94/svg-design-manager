import { useNavigate } from 'react-router-dom';
import { Design } from '@svg-manager/shared';

interface DesignCardProps {
  design: Design;
}

const DesignCard = ({ design }: DesignCardProps) => {
  const navigate = useNavigate();

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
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
    <div
      onClick={() => navigate(`/designs/${design._id}`)}
      className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {design.filename}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {formatDate(design.createdAt)}
          </p>
        </div>
        <span className={getStatusBadgeClass(design.status)}>
          {design.status}
        </span>
      </div>

      <div className="space-y-3">
        {design.svgWidth && design.svgHeight && (
          <div className="flex items-center text-sm">
            <svg
              className="h-4 w-4 text-gray-400 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            <span className="text-gray-700">
              {design.svgWidth} × {design.svgHeight}
            </span>
          </div>
        )}

        <div className="flex items-center text-sm">
          <svg
            className="h-4 w-4 text-gray-400 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5z"
            />
          </svg>
          <span className="text-gray-700">{design.itemsCount} rectangles</span>
        </div>

        <div className="flex items-center text-sm">
          <svg
            className="h-4 w-4 text-gray-400 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <span className="text-gray-700">
            {formatCoverage(design.coverageRatio)} coverage
          </span>
        </div>

        {design.issues && design.issues.length > 0 && (
          <div className="flex items-start text-sm pt-2 border-t border-gray-100">
            <svg
              className="h-4 w-4 text-red-600 mr-2 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div className="flex-1">
              <span className="text-red-700 font-medium">Issues: </span>
              <span className="text-red-600">{design.issues.join(', ')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DesignCard;
