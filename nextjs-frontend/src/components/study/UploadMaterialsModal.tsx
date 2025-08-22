'use client';

import { useState, useCallback } from 'react';
import { FiUpload, FiX, FiFile, FiCheck } from 'react-icons/fi';
import { apiService } from '@/lib/api';

interface UploadMaterialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess?: (studyPlan: any) => void;
}

export function UploadMaterialsModal({ isOpen, onClose, onUploadSuccess }: UploadMaterialsModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [error, setError] = useState<string>('');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileSelect(files[0]);
    }
  }, []);

  const handleFileSelect = (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please select a PDF file');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setError('File size must be less than 10MB');
      return;
    }
    
    setSelectedFile(file);
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setError('');

    try {
      // Upload PDF and get content preview
      const uploadResponse = await apiService.uploadPDF(selectedFile);
      
      // Generate study plan from the uploaded content
      const studyPlan = await apiService.generateStudyPlan(uploadResponse.content_preview);
      
      setUploadResult({
        upload: uploadResponse,
        studyPlan: studyPlan
      });

      // Notify parent component
      if (onUploadSuccess) {
        onUploadSuccess(studyPlan);
      }

    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to upload PDF. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const resetModal = () => {
    setSelectedFile(null);
    setUploadResult(null);
    setError('');
    setUploading(false);
    setDragActive(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">Upload Study Materials</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!uploadResult ? (
            <>
              {/* Upload Section */}
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="space-y-4">
                  <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <FiUpload className="w-6 h-6 text-gray-600" />
                  </div>
                  
                  <div>
                    <p className="text-gray-600">
                      Drag and drop your PDF here, or{' '}
                      <label className="text-primary-600 hover:text-primary-700 cursor-pointer underline">
                        browse files
                        <input
                          type="file"
                          accept=".pdf"
                          className="hidden"
                          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                        />
                      </label>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      PDF files only, max 10MB
                    </p>
                  </div>
                </div>
              </div>

              {/* Selected File */}
              {selectedFile && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                        <FiFile className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{selectedFile.name}</p>
                        <p className="text-xs text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedFile(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              {/* Upload Button */}
              <div className="mt-6 flex space-x-4">
                <button
                  onClick={handleUpload}
                  disabled={!selectedFile || uploading}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                    selectedFile && !uploading
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {uploading ? 'Processing...' : 'Upload & Generate Study Plan'}
                </button>
                <button
                  onClick={handleClose}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            /* Success Section */
            <div className="space-y-6">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <FiCheck className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Upload Successful!</h3>
                <p className="text-gray-600 mt-2">Your study plan has been generated.</p>
              </div>

              {/* Content Preview */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Content Preview:</h4>
                <p className="text-sm text-gray-700 line-clamp-3">
                  {uploadResult.upload.content_preview}
                </p>
              </div>

              {/* Study Plan Preview */}
              <div className="bg-primary-50 rounded-lg p-4">
                <h4 className="font-medium text-primary-900 mb-2">Study Plan Generated:</h4>
                <p className="text-sm text-primary-800 mb-3">
                  {uploadResult.studyPlan.course_overview}
                </p>
                <div className="text-sm">
                  <span className="font-medium text-primary-900">
                    {uploadResult.studyPlan.weekly_schedule?.length || 0} weeks planned
                  </span>
                  <span className="mx-2">•</span>
                  <span className="font-medium text-primary-900">
                    {uploadResult.studyPlan.study_tips?.length || 0} study tips included
                  </span>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleClose}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-medium"
                >
                  Continue to Dashboard
                </button>
                <button
                  onClick={resetModal}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
                >
                  Upload Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}