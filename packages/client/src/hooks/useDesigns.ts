import { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Design } from '@svg-manager/shared';

interface UseDesignsReturn {
  designs: Design[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useDesigns = (): UseDesignsReturn => {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get('/designs');

      if (response.data.success) {
        setDesigns(response.data.data.designs);
      }
    } catch (err: any) {
      console.error('Error fetching designs:', err);
      setError(err.response?.data?.error || 'Failed to load designs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  return {
    designs,
    loading,
    error,
    refetch: fetchDesigns,
  };
};
