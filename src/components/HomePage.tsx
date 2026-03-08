import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus, Building2, LogOut } from 'lucide-react';
import {StudentLoginModal}  from './StudentLoginModal';
import { CompanyLoginModal } from './CompanyLoginModal';
import { SearchResults } from './SearchResults';
import { CompanyDetail } from './CompanyDetail';
import { Company } from '../types';
import { getCompanies, initializeSampleData } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

const StudentLoginModalAny = StudentLoginModal as any;
const CompanyLoginModalAny = CompanyLoginModal as any;

export function HomePage() {
  const { user, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [studentModalMode, setStudentModalMode] = useState<'login' | 'register'>('login');
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [companyModalMode, setCompanyModalMode] = useState<'login' | 'register'>('login');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Company[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showCompanyDetail, setShowCompanyDetail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    industry: '',
    location: '',
    companySize: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // when a user logs in we briefly show the original home page layout with
  // a welcome message, then they can use the dashboard links if desired.
  const [showWelcome, setShowWelcome] = useState(false);

  // toggle welcome view based on auth state and clear any leftover search data
  useEffect(() => {
    if (user) {
      setShowWelcome(true);
    } else {
      setShowWelcome(false);
      setShowResults(false);
      setSearchQuery('');
    }
  }, [user]);

  // Initialize sample data on component mount
  useEffect(() => {
    const initData = async () => {
      try {
        await initializeSampleData();
      } catch (error) {
        console.error('Error initializing sample data:', error);
      }
    };
    initData();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim() && !filters.industry && !filters.location && !filters.companySize) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setLoading(true);
    try {
      // Search companies using Firebase with filters
      const companies = await getCompanies(searchQuery, filters);
      setSearchResults(companies as Company[]);
      setShowResults(true);
      console.log('Search results:', companies);
    } catch (error) {
      console.error('Error searching companies:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCompany = (company: Company) => {
    setSelectedCompany(company);
    setShowCompanyDetail(true);
  };

  return (
    <div>
      {/* logged-in state */}
      {/* logged-in state */}
      {user && showWelcome && (
          <>
            {/* mimic the public hero/cards but with welcome messaging */}
            <div className="relative py-16">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg shadow-green-200">
                    <h2 className="text-black text-center font-bold">Your Dashboard</h2>
                    <p className="text-gray-600 text-center">Manage your profile and activities</p>
                  </div>
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg shadow-green-200">
                    <h2 className="text-black text-center font-bold">Search Opportunities</h2>
                    <p className="text-gray-600 text-center">Browse internships and jobs</p>
                  </div>
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg shadow-green-200">
                    <h2 className="text-black text-center font-bold">Need Help?</h2>
                    <p className="text-gray-600 text-center">Reach out via the support menu</p>
                  </div>
                </div>
              </div>
            </div>

            {/* continue browsing and logout */}
            <div className="flex flex-col items-center gap-4 mt-6">
              <button
                onClick={() => navigate('/vacancies')}
                className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-lg shadow-green-200 hover:bg-green-700"
              >
                Continue browsing
              </button>
              <button
                onClick={() => { logout(); setShowWelcome(false); }}
                className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-lg shadow-green-200 hover:bg-green-700"
              >
                Logout
              </button>
            </div>
          </>
        )}
      {user && !showWelcome && (
          <div className="bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-6">
              {/* Welcome Header Section */}
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 mb-12 shadow-lg">
                <div className="flex items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <span className="text-4xl">👋</span>
                      </div>
                      <div>
                        <p className="text-white text-sm opacity-90">Welcome back!</p>
                        <h1 className="text-white text-4xl font-bold">{userProfile?.name || userProfile?.companyName || 'User'}</h1>
                      </div>
                    </div>
                    <p className="text-white text-lg mb-4 opacity-90">
                      {userProfile?.userType === 'company' 
                        ? '🏢 Company Dashboard - Manage your internship postings and applications' 
                        : '🎓 Student Dashboard - Explore amazing internship opportunities'}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-4 py-2 bg-white bg-opacity-20 text-white rounded-full text-sm font-medium backdrop-blur-sm">
                        {userProfile?.userType === 'company' ? 'Company' : 'Student'} Account
                      </span>
                      <span className="px-4 py-2 bg-white bg-opacity-20 text-white rounded-full text-sm font-medium backdrop-blur-sm">
                        ✓ Verified
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-all font-medium shadow-md hover:shadow-lg"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </div>
              </div>

            {/* Show search if student */}
            {userProfile?.userType === 'student' && (
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 mb-8 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="text-black text-center mb-6 text-2xl font-bold">🔍 Search Opportunities</h2>
                <form onSubmit={handleSearch} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Search by title, company, or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-3 bg-gradient-to-r from-black to-gray-800 text-white rounded-lg hover:from-gray-800 hover:to-black transition-all disabled:opacity-50 font-medium shadow-md"
                  >
                    {loading ? 'Searching...' : 'Search Opportunities'}
                  </button>
                </form>
              </div>
            )}

            {/* Show company dashboard if company */}
            {userProfile?.userType === 'company' && (
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-md">
                <h2 className="text-black mb-8 text-2xl font-bold">📊 Company Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all transform hover:scale-105">
                    <div className="text-4xl mb-3">📝</div>
                    <h3 className="text-black mb-2 font-bold text-lg">Post a Vacancy</h3>
                    <p className="text-gray-600">Create a new job posting for internship positions</p>
                  </button>
                  <button className="p-8 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-lg hover:border-green-500 hover:shadow-lg transition-all transform hover:scale-105">
                    <div className="text-4xl mb-3">📨</div>
                    <h3 className="text-black mb-2 font-bold text-lg">View Applications</h3>
                    <p className="text-gray-600">Review and manage student applications</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {!user && (
        /* If not logged in, show login/register cards */
        <>
      {/* Hero Section with Cards */}
        <div className="relative py-16" style={{backgroundImage: "linear-gradient(rgba(249,250,251,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
          <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-black mb-4">
              Connect Students with Opportunities
            </h1>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              The bridge between talented students and forward-thinking companies
            </p>
          </div>

          {/* Three Large Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Search Vacancies Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 transition-all shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Search className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-black text-center mb-4">
                Search Vacancies
              </h2>
              <p className="text-gray-600 text-center mb-6">
                Browse through hundreds of internship and job opportunities
              </p>
              <form onSubmit={handleSearch} className="space-y-4">
                <input
                  type="text"
                  placeholder="Search by title, company, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                
                {/* Filters */}
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setShowFilters(!showFilters)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    Filters
                  </button>
                  
                  {showFilters && (
                    <div className="flex gap-2">
                      <select
                        value={filters.industry}
                        onChange={(e) => setFilters({...filters, industry: e.target.value})}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">All Industries</option>
                        <option value="Technology">Technology</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Data Analytics">Data Analytics</option>
                        <option value="Design">Design</option>
                        <option value="Sustainability">Sustainability</option>
                      </select>
                      
                      <select
                        value={filters.location}
                        onChange={(e) => setFilters({...filters, location: e.target.value})}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">All Locations</option>
                        <option value="Helsinki">Helsinki</option>
                        <option value="Tampere">Tampere</option>
                        <option value="Espoo">Espoo</option>
                        <option value="Turku">Turku</option>
                        <option value="Remote">Remote</option>
                      </select>
                      
                      <select
                        value={filters.companySize}
                        onChange={(e) => setFilters({...filters, companySize: e.target.value})}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">All Sizes</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-100">51-100 employees</option>
                        <option value="100+">100+ employees</option>
                      </select>
                    </div>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Searching...' : 'Search Opportunities'}
                </button>
              </form>
            </div>

            {/* Student Login/Register Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 transition-all shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <UserPlus className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-black text-center mb-4">
                For Students
              </h2>
              <p className="text-gray-600 text-center mb-6">
                Create your profile and apply for internships
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setStudentModalMode('login');
                    setShowStudentModal(true);
                  }}
                  className="w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setStudentModalMode('register');
                    setShowStudentModal(true);
                  }}
                  className="w-full px-6 py-3 border-2 border-black text-black rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Register
                </button>
              </div>
            </div>

            {/* Company Login Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 transition-all shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Building2 className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-black text-center mb-4">
                For Companies
              </h2>
              <p className="text-gray-600 text-center mb-6">
                Post vacancies and find talented students
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setCompanyModalMode('login');
                    setShowCompanyModal(true);
                  }}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Company Login
                </button>
                <button
                  onClick={() => {
                    setCompanyModalMode('register');
                    setShowCompanyModal(true);
                  }}
                  className="w-full px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
                >
                  Register Company
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-black mb-4">
              Why Choose interlink?
            </h2>
            <p className="text-gray-600 mb-6">
              interlink is the premier platform connecting students with companies offering 
              internships and entry-level positions. We make it easy for students to find 
              opportunities and for companies to discover talented candidates.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600">✓</span>
                </div>
                <span className="text-gray-700">Access to thousands of verified opportunities</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600">✓</span>
                </div>
                <span className="text-gray-700">Direct connection with hiring managers</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600">✓</span>
                </div>
                <span className="text-gray-700">Easy application process</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600">✓</span>
                </div>
                <span className="text-gray-700">Career guidance and support</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-black mb-4">
              How It Works
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-black mb-2">Create Your Profile</h3>
                  <p className="text-gray-600">
                    Sign up and build your profile with your skills, education, and experience
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-black mb-2">Browse Opportunities</h3>
                  <p className="text-gray-600">
                    Search and filter through vacancies that match your interests
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-black mb-2">Apply & Connect</h3>
                  <p className="text-gray-600">
                    Submit your application and connect directly with companies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gray-50 rounded-2xl p-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-black mb-2">5,000+</div>
              <p className="text-gray-600">Active Students</p>
            </div>
            <div>
              <div className="text-black mb-2">1,200+</div>
              <p className="text-gray-600">Partner Companies</p>
            </div>
            <div>
              <div className="text-black mb-2">3,500+</div>
              <p className="text-gray-600">Vacancies Posted</p>
            </div>
            <div>
              <div className="text-black mb-2">85%</div>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {showResults && (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <SearchResults 
            companies={searchResults} 
            onSelectCompany={handleSelectCompany} 
          />
        </div>
      )}

      {/* Modals */}
      {showStudentModal && (
        <StudentLoginModalAny 
          onClose={() => setShowStudentModal(false)} 
          initialMode={studentModalMode}
          onLoginSuccess={() => {
            setShowResults(false);
            setSearchQuery('');
          }}
        />
      )}
      {showCompanyModal && (
        <CompanyLoginModalAny 
          onClose={() => setShowCompanyModal(false)} 
          initialMode={companyModalMode}
        />
      )}
      {showCompanyDetail && selectedCompany && (
        <CompanyDetail 
          company={selectedCompany} 
          onClose={() => setShowCompanyDetail(false)} 
        />
      )}
        </>
      )}
    </div>
  );
}

