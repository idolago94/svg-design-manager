import { Link } from 'react-router-dom';
import { useDesigns } from '../hooks/useDesigns';
import DesignCard from '../components/DesignCard';
import Loader from '../components/svgs/Loader';
import InfoIcon from '../components/svgs/InfoIcon';
import DocumentIcon from '../components/svgs/DocumentIcon';

const DesignsList = () => {
  const { designs, loading, error, refetch } = useDesigns();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <Loader className='mb-4 h-12 w-12' />
          <p className="text-gray-600">Loading designs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card max-w-2xl mx-auto">
        <div className="text-center">
          <InfoIcon className='h-12 w-12 text-red-600 mb-4' />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Failed to Load Designs
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button onClick={refetch} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (designs.length === 0) {
    return (
      <div className="card max-w-2xl mx-auto text-center">
        <DocumentIcon className='h-16 w-16 text-gray-400 mb-4' />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No Designs Yet
        </h2>
        <p className="text-gray-600 mb-6">
          Upload your first SVG file to get started analyzing rectangle elements
        </p>
        <Link to="/upload" className="btn-primary">
          Upload SVG File
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Designs</h1>
          <p className="text-gray-600 mt-1">
            {designs.length} design{designs.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link to="/upload" className="btn-primary">
          Upload New Design
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designs.map((design) => (
          <DesignCard key={design._id} design={design} />
        ))}
      </div>
    </div>
  );
};

export default DesignsList;
