import { useState, useEffect } from 'react';
import { X, MapPin, Users, DollarSign, Globe, Calendar, Mail, Phone } from 'lucide-react';
import { Company, Application } from "../types";
import { useAuth } from '../contexts/AuthContext';
import { ApplicationUploadModal } from './ApplicationUploadModal';
import { ApplicationStatus } from './ApplicationStatus';
import { getStudentApplications } from '../firebase';

interface CompanyDetailProps {
  company: Company;
  onClose: () => void;
}


export function CompanyDetail({ company, onClose }: CompanyDetailProps) {
  const { user, userProfile } = useAuth();
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [currentApplication, setCurrentApplication] = useState<Application | null>(null);

  // Load user applications on mount
  useEffect(() => {
    if (user && userProfile?.userType === 'student') {
      loadApplications();
    }
  }, [user, userProfile]);

  const loadApplications = async () => {
    if (!user) return;
    
    setLoadingApplications(true);
    try {
      const userApps = await getStudentApplications(user.uid);
      setApplications(userApps as Application[]);
      
      // Check if student has already applied to this company
      const appliedToThisCompany = (userApps as Application[]).find(
        app => app.companyId === company.id
      );
      
      if (appliedToThisCompany) {
        setHasApplied(true);
        setCurrentApplication(appliedToThisCompany as Application);
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoadingApplications(false);
    }
  };

  const handleApplicationSuccess = async () => {
    // Reload applications after successful submission
    await loadApplications();
  };

  const isStudent = userProfile?.userType === 'student';
  const isLoggedIn = !!user;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-gray-900">Company Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
              {company.logo}
            </div>
            
            <div className="flex-1">
              <h1 className="text-gray-900 mb-2">{company.name}</h1>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                {company.industry}
              </span>
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-gray-900 mb-3">About</h3>
            <p className="text-gray-600 leading-relaxed">
              {company.description}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Location</p>
                  <p className="text-gray-900">{company.location}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Employees</p>
                  <p className="text-gray-900">{company.employees}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Revenue</p>
                  <p className="text-gray-900">{company.revenue}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Website</p>
                  <a href={`https://${company.website}`} className="text-blue-600 hover:underline">
                    {company.website}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Founded</p>
                  <p className="text-gray-900">{company.founded}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 mb-1">Email</p>
                  <a href={`mailto:contact@${company.website || ''}`} className="text-blue-600 hover:underline">
                    contact@{(company?.website || '').replace('www.', '')}
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Application Status */}
          {isStudent && hasApplied && currentApplication && (
            <div className="mb-8">
              <h3 className="text-gray-900 mb-3">Your Application Status</h3>
              <ApplicationStatus application={currentApplication} />
            </div>
          )}
          
          <div className="flex gap-3">
            {isLoggedIn && isStudent ? (
              <>
                <button 
                  onClick={() => setShowApplicationModal(true)}
                  disabled={hasApplied}
                  className={`flex-1 px-6 py-3 rounded-lg transition-colors ${
                    hasApplied 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {hasApplied ? 'Already Applied' : 'Apply Now'}
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
              </>
            ) : (
              <>
                <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Add to List
                </button>
                <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Export Details
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Application Upload Modal */}
      {showApplicationModal && (
        <ApplicationUploadModal
          company={company}
          onClose={() => setShowApplicationModal(false)}
          onSubmitSuccess={handleApplicationSuccess}
        />
      )}
    </div>
  );
}
