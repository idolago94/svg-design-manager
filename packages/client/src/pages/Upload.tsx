import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import axios from '../api/axios';
import { Design } from '@svg-manager/shared';

const Upload = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadedDesign, setUploadedDesign] = useState<Design | null>(null);
  const [error, setError] = useState<string>('');

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError('');
    setUploadSuccess(false);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      // Create FormData
      const formData = new FormData();
      formData.append('file', selectedFile);

      // Upload file
      const response = await axios.post('/designs/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setUploadSuccess(true);
        setUploadedDesign(response.data.data.design);
        setSelectedFile(null);

        // Navigate to designs list after 2 seconds
        setTimeout(() => {
          navigate('/designs');
        }, 2000);
      }
    } catch (err: any) {
      console.error('Upload error:', err);
      setError(
        err.response?.data?.error || 'Failed to upload file. Please try again.'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setUploadSuccess(false);
    setUploadedDesign(null);
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload SVG File</h1>
        <p className="text-gray-600">
          Upload an SVG file to analyze its rectangle elements and metrics
        </p>
      </div>

      {!uploadSuccess ? (
        <>
          <FileUpload onFileSelect={handleFileSelect} />

          {selectedFile && (
            <div className="mt-6 card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Selected File
              </h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg
                    className="h-10 w-10 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">
                      {selectedFile.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Remove
                </button>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploading ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Uploading...
                    </span>
                  ) : (
                    'Upload File'
                  )}
                </button>
                <button onClick={handleReset} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg
                  className="h-5 w-5 text-red-600 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="card text-center">
          <div className="flex justify-center mb-4">
            <svg
              className="h-16 w-16 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Upload Successful!
          </h2>
          <p className="text-gray-600 mb-4">
            Your SVG file has been uploaded and is being processed.
          </p>
          {uploadedDesign && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Filename:</span>{' '}
                {uploadedDesign.filename}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-medium">Status:</span>{' '}
                <span className="badge badge-processing ml-1">
                  {uploadedDesign.status}
                </span>
              </p>
            </div>
          )}
          <p className="text-sm text-gray-500 mb-4">
            Redirecting to designs list...
          </p>
          <button onClick={() => navigate('/designs')} className="btn-primary">
            View All Designs
          </button>
        </div>
      )}
    </div>
  );
};

export default Upload;
