import { Building2, MapPin, Users, DollarSign } from 'lucide-react';
import { Company } from "../types";

interface CompanyDetailProps {
  company: Company;
  onClose: () => void;
}

interface CompanyGridProps {
  companies: Company[];
  onSelectCompany: (company: Company) => void;
} 

export function CompanyGrid({ companies, onSelectCompany }: CompanyGridProps) {
  if (companies.length === 0) {
    return (
      <div className="text-center py-16">
        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">No companies found</p>
        <p className="text-gray-400 mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {companies.map((company) => (
        <button
          key={company.id}
          onClick={() => onSelectCompany(company)}
          className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
              {company.logo}
            </div>
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              {company.industry}
            </span>
          </div>
          
          <h3 className="text-gray-900 mb-2">{company.name}</h3>
          
          <p className="text-gray-600 mb-4 line-clamp-2">
            {company.description}
          </p>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-500">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{company.location}</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-500">
              <Users className="w-4 h-4" />
              <span className="text-sm">{company.employees} employees</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-500">
              <DollarSign className="w-4 h-4" />
              <span className="text-sm">{company.revenue} revenue</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
