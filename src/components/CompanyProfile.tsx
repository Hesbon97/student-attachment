import { X, ExternalLink, Mail, Phone, MapPin, Users, Building2, Calendar, TrendingUp, Download, Share2 } from 'lucide-react';
import type { Company } from './types';

interface CompanyProfileProps {
  company: Company;
  onClose: () => void;
}

export function CompanyProfile({ company, onClose }: CompanyProfileProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Company Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Company Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-gray-900">{company.name}</h1>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">
                    {company.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{company.description}</p>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {company.website}
                  </a>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600">Business ID: {company.businessId}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
                <button className="flex items-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  <Download className="w-5 h-5" />
                  Export data
                </button>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Building2 className="w-4 h-4" />
                <span className="text-sm">Industry</span>
              </div>
              <p className="text-gray-900">{company.industry}</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Users className="w-4 h-4" />
                <span className="text-sm">Employees</span>
              </div>
              <p className="text-gray-900">{company.employees}</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">Revenue</span>
              </div>
              <p className="text-gray-900">{company.revenue}</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Founded</span>
              </div>
              <p className="text-gray-900">{company.founded}</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 mb-8">
            <h3 className="text-gray-900 mb-4">Contact Information</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-gray-600 text-sm mb-1">Address</p>
                  <p className="text-gray-900">{company.location}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-gray-600 text-sm mb-1">Phone</p>
                  <a href={`tel:${company.phone}`} className="text-gray-900 hover:text-emerald-600">
                    {company.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-gray-600 text-sm mb-1">Email</p>
                  <a href={`mailto:${company.email}`} className="text-gray-900 hover:text-emerald-600">
                    {company.email}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-gray-600 text-sm mb-1">Website</p>
                  <a
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 hover:text-emerald-600"
                  >
                    {company.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Overview */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-gray-900 mb-4">Financial Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Revenue</span>
                  <span className="text-gray-900">{company.revenue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Growth Rate</span>
                  <span className="text-emerald-600">{company.growth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Year Founded</span>
                  <span className="text-gray-900">{company.founded}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="text-gray-900">{company.status}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-gray-900 mb-4">Company Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Industry</span>
                  <span className="text-gray-900">{company.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Employees</span>
                  <span className="text-gray-900">{company.employees}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location</span>
                  <span className="text-gray-900">{company.location.split(',')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Business ID</span>
                  <span className="text-gray-900">{company.businessId}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              Add to list
            </button>
            <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Save for later
            </button>
            <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Request contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
