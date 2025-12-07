import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          SVG Design Manager
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Upload, process, and visualize SVG files with rectangle validation
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="card text-left">
            <div className="flex items-center mb-4">
              <svg
                className="h-8 w-8 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <h2 className="text-xl font-semibold ml-3">Upload SVG Files</h2>
            </div>
            <p className="text-gray-600">
              Upload your SVG files and let the system automatically process and
              extract rectangle data.
            </p>
          </div>

          <div className="card text-left">
            <div className="flex items-center mb-4">
              <svg
                className="h-8 w-8 text-green-600"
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
              <h2 className="text-xl font-semibold ml-3">Analyze Metrics</h2>
            </div>
            <p className="text-gray-600">
              View detailed metrics including item count, coverage ratio, and
              detect issues like out-of-bounds rectangles.
            </p>
          </div>

          <div className="card text-left">
            <div className="flex items-center mb-4">
              <svg
                className="h-8 w-8 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <h2 className="text-xl font-semibold ml-3">Canvas Preview</h2>
            </div>
            <p className="text-gray-600">
              Interactive HTML Canvas rendering with hover effects to explore
              rectangle details.
            </p>
          </div>

          <div className="card text-left">
            <div className="flex items-center mb-4">
              <svg
                className="h-8 w-8 text-red-600"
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
              <h2 className="text-xl font-semibold ml-3">Issue Detection</h2>
            </div>
            <p className="text-gray-600">
              Automatic detection of empty SVGs and out-of-bounds rectangles with
              visual indicators.
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Link to="/upload" className="btn-primary">
            Upload SVG File
          </Link>
          <Link to="/designs" className="btn-secondary">
            View All Designs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
