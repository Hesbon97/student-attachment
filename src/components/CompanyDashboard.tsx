import { useState, useEffect } from 'react';
import { Briefcase, Plus, Edit, Trash2, MapPin, Clock, DollarSign, Users, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { addVacancy, getVacancies, deleteVacancy } from '../firebase';
import { Vacancy } from '../types';
import { toast } from 'sonner';

export function CompanyDashboard() {
  const { user, userProfile } = useAuth();
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    location: '',
    type: 'Full-time Internship',
    duration: '6 months',
    salary: ''
  });

  // Check if user is a company
  if (!user || userProfile?.userType !== 'company') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">This page is only available for company accounts.</p>
        </div>
      </div>
    );
  }

  // Load company vacancies
  useEffect(() => {
    loadVacancies();
  }, [user]);

  const loadVacancies = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const companyVacancies = await getVacancies(user.uid);
      setVacancies(companyVacancies as Vacancy[]);
    } catch (error) {
      console.error('Error loading vacancies:', error);
      toast.error('Failed to load vacancies');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    try {
      const vacancyData = {
        title: formData.title,
        description: formData.description,
        requirements: formData.requirements.split(',').map(req => req.trim()).filter(req => req),
        location: formData.location,
        type: formData.type,
        duration: formData.duration,
        salary: formData.salary,
        companyId: user.uid,
        company: userProfile?.companyName || 'Unknown Company'
      };

      if (editingVacancy) {
        // Update existing vacancy
        await addVacancy({ ...vacancyData, id: editingVacancy.id });
        toast.success('Vacancy updated successfully!');
      } else {
        // Add new vacancy
        await addVacancy(vacancyData);
        toast.success('Vacancy posted successfully!');
      }

      // Reset form
      setFormData({
        title: '',
        description: '',
        requirements: '',
        location: '',
        type: 'Full-time Internship',
        duration: '6 months',
        salary: ''
      });
      setShowAddForm(false);
      setEditingVacancy(null);
      loadVacancies();
    } catch (error) {
      console.error('Error saving vacancy:', error);
      toast.error('Failed to save vacancy');
    }
  };

  const handleEdit = (vacancy: Vacancy) => {
    setEditingVacancy(vacancy);
    setFormData({
      title: vacancy.title,
      description: vacancy.description,
      requirements: vacancy.requirements?.join(', ') || '',
      location: vacancy.location,
      type: vacancy.type,
      duration: vacancy.duration,
      salary: vacancy.salary || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = async (vacancyId: string) => {
    if (!confirm('Are you sure you want to delete this vacancy?')) return;

    try {
      await deleteVacancy(vacancyId);
      toast.success('Vacancy deleted successfully!');
      loadVacancies();
    } catch (error) {
      console.error('Error deleting vacancy:', error);
      toast.error('Failed to delete vacancy');
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Dashboard</h1>
          <p className="text-gray-600">Manage your internship postings and applications</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Vacancies</p>
                <p className="text-2xl font-bold text-gray-900">{vacancies.length}</p>
              </div>
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Company Profile</p>
                <p className="text-lg font-bold text-gray-900">{userProfile?.companyName}</p>
              </div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-sm font-medium">CP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add Vacancy Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingVacancy(null);
              setFormData({
                title: '',
                description: '',
                requirements: '',
                location: '',
                type: 'Full-time Internship',
                duration: '6 months',
                salary: ''
              });
            }}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Post New Vacancy
          </button>
        </div>

        {/* Vacancies List */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Your Vacancies</h2>
          </div>
          
          {vacancies.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No vacancies posted yet</h3>
              <p className="text-gray-600 mb-4">Start by posting your first internship opportunity</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Post Your First Vacancy
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {vacancies.map((vacancy) => (
                <div key={vacancy.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{vacancy.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{vacancy.description}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {vacancy.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {vacancy.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {vacancy.type}
                        </div>
                        {vacancy.salary && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {vacancy.salary}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(vacancy)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(vacancy.id!)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add/Edit Vacancy Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingVacancy ? 'Edit Vacancy' : 'Post New Vacancy'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingVacancy(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g. Software Development Intern"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Description *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Describe the role, responsibilities, and what the intern will learn..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Requirements *
                  </label>
                  <textarea
                    required
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g. JavaScript, React, Node.js, Git (comma separated)"
                  />
                  <p className="text-sm text-gray-500 mt-1">Separate requirements with commas</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g. Helsinki, Finland"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Internship Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="Full-time Internship">Full-time Internship</option>
                      <option value="Part-time Internship">Part-time Internship</option>
                      <option value="Remote Internship">Remote Internship</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration
                    </label>
                    <select
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="3 months">3 months</option>
                      <option value="6 months">6 months</option>
                      <option value="9 months">9 months</option>
                      <option value="12 months">12 months</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Salary (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g. €1500/month"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    {editingVacancy ? 'Update Vacancy' : 'Post Vacancy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingVacancy(null);
                    }}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
