import { useState } from 'react';
import { X, Upload, FileText, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { Company } from '../types';
import { toast } from 'sonner';
import { submitApplication } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { useNetworkStatus } from '../hooks/useNetworkStatus';

interface ApplicationUploadModalProps {
  company: Company;
  vacancyId?: string;
  onClose: () => void;
  onSubmitSuccess?: () => void;
}

export function ApplicationUploadModal({ 
  company, 
  vacancyId,
  onClose, 
  onSubmitSuccess 
}: ApplicationUploadModalProps) {
  const { user, userProfile } = useAuth();
  const { isOnline, isOfflineMode } = useNetworkStatus();
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [documentsFiles, setDocumentsFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleCVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setCvFile(files[0]);
    }
  };

  const handleDocumentsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setDocumentsFiles(Array.from(files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cvFile) {
      toast.error('Please upload your CV');
      return;
    }

    if (documentsFiles.length === 0) {
      toast.error('Please upload at least one document');
      return;
    }

    if (!user || !userProfile) {
      toast.error('User information not found');
      return;
    }

    setUploading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('cv', cvFile);
      documentsFiles.forEach((file) => {
        formData.append('documents', file);
      });
      formData.append('studentId', user.uid);
      formData.append('studentName', userProfile.name);
      formData.append('studentEmail', user.email || '');
      formData.append('companyId', company.id);
      formData.append('companyName', company.name);

      // Call backend function to handle file upload and application creation
      const applicationId = await submitApplication(
        user.uid,
        userProfile.name,
        user.email || '',
        company.id,
        company.name,
        vacancyId || '',
        cvFile,
        documentsFiles
      );

      // Check if application was saved in offline mode
      const isOfflineMode = applicationId.startsWith('app_');
      
      if (isOfflineMode) {
        toast.success('Application saved locally! It will be submitted when you\'re back online.');
      } else {
        toast.success('Application submitted successfully!');
      }
      
      onClose();
      onSubmitSuccess?.();
    } catch (error: any) {
      console.error('Error submitting application:', error);
      
      // Check if it's a network/offline error
      if (error.message && (error.message.includes('offline') || error.message.includes('network'))) {
        toast.error('You appear to be offline. Your application has been saved locally and will be submitted when you reconnect.');
      } else {
        toast.error(error.message || 'Failed to submit application');
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-black">Apply to {company.name}</h2>
            <p className="text-gray-600 text-sm">Upload your CV and required documents</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Network Status Alert */}
            {isOfflineMode && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
                <WifiOff className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-yellow-900 font-medium">Offline Mode</h3>
                  <p className="text-yellow-700 text-sm">
                    You're currently offline. Your application will be saved locally and submitted automatically when you reconnect.
                  </p>
                </div>
              </div>
            )}

            {/* Alert */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-blue-900 font-medium">Important</h3>
                <p className="text-blue-700 text-sm">
                  Please provide your CV and all required documents. After submission, your application status will be shown as "Pending" and will be updated by the company based on their review.
                </p>
              </div>
            </div>

            {/* CV Upload */}
            <div>
              <label className="block text-gray-700 font-medium mb-3">
                Upload CV/Resume
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  id="cv-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleCVChange}
                  className="hidden"
                />
                <label
                  htmlFor="cv-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="w-8 h-8 text-gray-400" />
                  <span className="text-gray-700 font-medium">
                    {cvFile ? cvFile.name : 'Click to upload or drag and drop'}
                  </span>
                  <span className="text-gray-500 text-sm">PDF, DOC, or DOCX (Max 5MB)</span>
                </label>
              </div>
              {cvFile && (
                <div className="mt-2 flex items-center gap-2 text-green-600">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm">{cvFile.name} selected</span>
                </div>
              )}
            </div>

            {/* Documents Upload */}
            <div>
              <label className="block text-gray-700 font-medium mb-3">
                Upload Additional Documents
              </label>
              <p className="text-gray-600 text-sm mb-3">
                (Cover letter, certificates, portfolio links, etc.)
              </p>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  id="documents-upload"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleDocumentsChange}
                  className="hidden"
                />
                <label
                  htmlFor="documents-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="w-8 h-8 text-gray-400" />
                  <span className="text-gray-700 font-medium">
                    {documentsFiles.length > 0
                      ? `${documentsFiles.length} file(s) selected`
                      : 'Click to upload or drag and drop'}
                  </span>
                  <span className="text-gray-500 text-sm">
                    PDF, DOC, DOCX, JPG, or PNG (Max 5MB each)
                  </span>
                </label>
              </div>
              {documentsFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  {documentsFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-green-600 text-sm"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{file.name}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setDocumentsFiles(
                            documentsFiles.filter((_, i) => i !== index)
                          );
                        }}
                        className="ml-auto text-gray-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submission Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 text-sm">
                <strong>Note:</strong> Once you submit your application, it will appear with a 
                <span className="text-yellow-600 font-medium"> Pending </span>
                status. The company will review your application and update the status to 
                <span className="text-green-600 font-medium"> Accepted </span>or 
                <span className="text-red-600 font-medium"> Rejected</span>.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading || !cvFile || documentsFiles.length === 0}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
