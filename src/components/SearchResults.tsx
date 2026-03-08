import { Building2, MapPin, Users, TrendingUp, ExternalLink } from 'lucide-react';
import type { Company } from '../types';

interface SearchResultsProps {
  companies: Company[];
  onSelectCompany: (company: Company) => void;
}

export function SearchResults({ companies, onSelectCompany }: SearchResultsProps) {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-gray-900 mb-2">Companies</h2>
        <p className="text-gray-600">{companies.length} results found</p>
      </div>

      {companies.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No companies found</p>
          <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="space-y-4">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer"
              onClick={() => onSelectCompany(company)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">{company.name}</h3>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs">
                      {company.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{company.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Building2 className="w-4 h-4" />
                      <span className="text-sm">{company.industry}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{company.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{company.employees} employees</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">{company.growth} growth</span>
                    </div>
                  </div>
                </div>

                <div className="text-right ml-6">
                  <div className="text-gray-900 mb-1">{company.revenue}</div>
                  <div className="text-gray-500 text-sm mb-3">Annual revenue</div>
                  <a
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 text-sm"
                  >
                    Visit website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="text-gray-500 text-sm">
                    Business ID: {company.businessId}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCompany(company);
                    }}
                    className="px-4 py-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                  >
                    View full profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
