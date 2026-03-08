import { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, Clock, Building2, Calendar, DollarSign } from 'lucide-react';
import { Vacancy } from '../types';
import { getVacancies } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { ApplicationUploadModal } from './ApplicationUploadModal';

export function VacanciesPage() {
  const { user, userProfile } = useAuth();
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    duration: ''
  });

  // Load vacancies from Firestore
  useEffect(() => {
    loadVacancies();
  }, []);

  const loadVacancies = async () => {
    try {
      setLoading(true);
      const allVacancies = await getVacancies(); // Get all vacancies (not company-specific)
      setVacancies(allVacancies as Vacancy[]);
    } catch (error) {
      console.error('Error loading vacancies:', error);
      // If Firebase fails, show empty state
      setVacancies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (vacancy: Vacancy) => {
    if (!user) {
      alert('Please login to apply for vacancies');
      return;
    }
    
    if (userProfile?.userType !== 'student') {
      alert('Only students can apply for vacancies');
      return;
    }

    setSelectedVacancy(vacancy);
    setShowApplicationModal(true);
  };

  const filteredVacancies = vacancies.filter(vacancy => {
    const matchesSearch = searchQuery === '' || 
      vacancy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vacancy.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = filters.location === '' || vacancy.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = filters.type === '' || vacancy.type === filters.type;
    const matchesDuration = filters.duration === '' || vacancy.duration === filters.duration;
    
    return matchesSearch && matchesLocation && matchesType && matchesDuration;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading vacancies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Vacancies</h1>
          <p className="text-gray-600">Discover internship opportunities from top companies</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search vacancies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Locations</option>
              <option value="Helsinki">Helsinki</option>
              <option value="Tampere">Tampere</option>
              <option value="Espoo">Espoo</option>
              <option value="Turku">Turku</option>
              <option value="Remote">Remote</option>
            </select>
            
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="Full-time Internship">Full-time</option>
              <option value="Part-time Internship">Part-time</option>
              <option value="Remote Internship">Remote</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredVacancies.length} {filteredVacancies.length === 1 ? 'vacancy' : 'vacancies'}
          </p>
        </div>

        {/* Vacancies List */}
        <div className="space-y-6">
          {filteredVacancies.map((vacancy) => (
            <div
              key={vacancy.id}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-black mb-2">{vacancy.title}</h2>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Building2 className="w-4 h-4" />
                    <span>{vacancy.company}</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {vacancy.posted}
                </div>
              </div>

              <p className="text-gray-600 mb-4">
                {vacancy.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  {vacancy.location}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  {vacancy.duration}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Briefcase className="w-4 h-4" />
                  {vacancy.type}
                </div>
                {vacancy.salary && (
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <DollarSign className="w-4 h-4" />
                    {vacancy.salary}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleApply(vacancy)}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {filteredVacancies.length === 0 && (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">No vacancies found</p>
            <p className="text-gray-400">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Application Modal */}
        {showApplicationModal && selectedVacancy && (
          <ApplicationUploadModal
            company={{ id: selectedVacancy.companyId!, name: selectedVacancy.company, logo: '', industry: '', description: '', location: '', employees: '' }}
            vacancyId={selectedVacancy.id}
            onClose={() => {
              setShowApplicationModal(false);
              setSelectedVacancy(null);
            }}
            onSubmitSuccess={() => {
              setShowApplicationModal(false);
              setSelectedVacancy(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
