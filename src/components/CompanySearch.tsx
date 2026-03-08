import { useState } from 'react';
import { Search, SlidersHorizontal, Download, ArrowLeft, X } from 'lucide-react';
import { SearchResults } from './SearchResults';
import { FiltersPanel } from './FiltersPanel';
import { CompanyProfile } from './CompanyProfile';
import type { Company, Filters } from '../types'; // ← CHANGED THIS LINE

const mockCompanies: Company[] = [
  // ...rest stays the same...
  {
    id: '1',
    name: 'Supercell Oy',
    logo: 'https://via.placeholder.com/100?text=Supercell',
    industry: 'Mobile Gaming',
    location: 'Helsinki, Finland',
    employees: 350,
    revenue: '€2.1B',
    founded: 2010,
    website: 'www.supercell.com',
    description: 'Finnish mobile game development company known for Clash of Clans and Clash Royale.',
    growth: '+12%',
    status: 'Active',
    businessId: '2336509-6',
    email: 'info@supercell.com',
    phone: '+358 9 4245 5200'
  },
  {
    id: '2',
    name: 'Wolt Enterprises Oy',
    logo: 'https://via.placeholder.com/100?text=Wolt',
    industry: 'Food Delivery',
    location: 'Helsinki, Finland',
    employees: 4200,
    revenue: '€450M',
    founded: 2014,
    website: 'www.wolt.com',
    description: 'Technology company known for its local delivery platform for food and merchandise.',
    growth: '+45%',
    status: 'Active',
    businessId: '2615854-7',
    email: 'hello@wolt.com',
    phone: '+358 10 322 9000'
  },
  {
    id: '3',
    name: 'Varjo Technologies Oy',
    logo: 'https://via.placeholder.com/100?text=Varjo',
    industry: 'Virtual Reality',
    location: 'Helsinki, Finland',
    employees: 180,
    revenue: '€24M',
    founded: 2016,
    website: 'www.varjo.com',
    description: 'Leading manufacturer of professional-grade VR/XR headsets and software.',
    growth: '+28%',
    status: 'Active',
    businessId: '2723903-9',
    email: 'contact@varjo.com',
    phone: '+358 40 123 4567'
  },
  {
    id: '4',
    name: 'Nightingale Health Oyj',
    logo: 'https://via.placeholder.com/100?text=Nightingale',
    industry: 'Healthcare Technology',
    location: 'Helsinki, Finland',
    employees: 95,
    revenue: '€8.5M',
    founded: 2002,
    website: 'www.nightingalehealth.com',
    description: 'Blood analysis technology company revolutionizing preventive healthcare.',
    growth: '+19%',
    status: 'Active',
    businessId: '1915735-1',
    email: 'info@nightingalehealth.com',
    phone: '+358 9 2311 6300'
  },
  {
    id: '5',
    name: 'Framery Oy',
    logo: 'https://via.placeholder.com/100?text=Framery',
    industry: 'Office Solutions',
    location: 'Tampere, Finland',
    employees: 320,
    revenue: '€120M',
    founded: 2010,
    website: 'www.frameryacoustics.com',
    description: 'Designer and manufacturer of soundproof private spaces and meeting pods.',
    growth: '+34%',
    status: 'Active',
    businessId: '2346001-1',
    email: 'info@frameryacoustics.com',
    phone: '+358 3 2141 2900'
  },
  {
    id: '6',
    name: 'Oura Health Oy',
    logo: 'https://via.placeholder.com/100?text=Oura',
    industry: 'Wearable Technology',
    location: 'Oulu, Finland',
    employees: 250,
    revenue: '€95M',
    founded: 2013,
    website: 'www.ouraring.com',
    description: 'Health technology company known for the Oura Ring sleep and activity tracker.',
    growth: '+52%',
    status: 'Active',
    businessId: '2551461-5',
    email: 'hello@ouraring.com',
    phone: '+358 40 987 6543'
  }
];

interface CompanySearchProps {
  onBack: () => void;
}

export function CompanySearch({ onBack }: CompanySearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [filters, setFilters] = useState<Filters>({
    industries: [],
    locations: [],
    employeeRanges: [],
    revenueRanges: [],
    status: []
  });

  const filteredCompanies = mockCompanies.filter(company => {
    const matchesSearch = searchQuery === '' || 
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = filters.industries.length === 0 || 
      filters.industries.includes(company.industry);
    
    const matchesLocation = filters.locations.length === 0 || 
      filters.locations.some(loc => company.location.includes(loc));
    
    return matchesSearch && matchesIndustry && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white">
                K
              </div>
              <span className="text-gray-900">Kompea</span>
            </div>

            <div className="flex-1 max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search companies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 rounded-lg transition-colors ${
                  showFilters ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                <Download className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Filters Sidebar */}
        {showFilters && (
          <FiltersPanel
            filters={filters}
            onFiltersChange={setFilters}
          />
        )}

        {/* Results */}
        <div className="flex-1">
          <SearchResults
            companies={filteredCompanies}
            onSelectCompany={setSelectedCompany}
          />
        </div>
      </div>

      {/* Company Profile Modal */}
      {selectedCompany && (
        <CompanyProfile
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
        />
      )}
    </div>
  );
}
