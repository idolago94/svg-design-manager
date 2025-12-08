import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from '../api/axios';
import { Design } from '@svg-manager/shared';
import DesignMetadata from '../components/DesignMetadata';
import Loader from '../components/svgs/Loader';
import InfoIcon from '../components/svgs/InfoIcon';
import LeftChevron from '../components/svgs/LeftChevron';
import GalleryIcon from '../components/svgs/GalleryIcon';

const DesignDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [design, setDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDesign = async () => {
      if (!id) {
        setError('No design ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(`/designs/${id}`);

        if (response.data.success) {
          setDesign(response.data.data.design);
        }
      } catch (err: any) {
        console.error('Error fetching design:', err);
        if (err.response?.status === 404) {
          setError('Design not found');
        } else {
          setError(err.response?.data?.error || 'Failed to load design');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDesign();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <Loader className="h-12 w-12 mb-4" />
          <p className="text-gray-600">Loading design...</p>
        </div>
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="card max-w-2xl mx-auto">
        <div className="text-center">
          <InfoIcon className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {error === 'Design not found' ? 'Design Not Found' : 'Error Loading Design'}
          </h2>
          <p className="text-gray-600 mb-4">{error || 'The design could not be loaded'}</p>
          <div className="flex justify-center gap-3">
            <button onClick={() => navigate('/designs')} className="btn-secondary">
              Back to Designs
            </button>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link to="/designs" className="text-gray-600 hover:text-gray-900 flex items-center mr-4">
            <LeftChevron className="h-5 w-5 mr-1" />
            Back to Designs
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Design Details</h1>
        <p className="text-gray-600">{design.filename}</p>
      </div>

      {/* Canvas Preview Placeholder */}
      <div className="card mb-8 bg-gray-50">
        <div className="text-center py-12">
          <GalleryIcon className="h-16 w-16 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Canvas Preview</h3>
          <p className="text-gray-600">Coming soon</p>
        </div>
      </div>

      {/* Metadata */}
      <DesignMetadata design={design} />
    </div>
  );
};

export default DesignDetails;
