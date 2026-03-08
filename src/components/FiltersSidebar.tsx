import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Filters } from '../App';

interface FiltersSidebarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

interface FilterSectionProps {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

function FilterSection({ title, options, selected, onToggle }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between mb-3 text-gray-900"
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isOpen && (
        <div className="space-y-2">
          {options.map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => onToggle(option)}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-600">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function FiltersSidebar({ filters, onFiltersChange }: FiltersSidebarProps) {
  const handleToggle = (category: keyof Filters, value: string) => {
    const currentValues = filters[category];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onFiltersChange({
      ...filters,
      [category]: newValues
    });
  };

  const handleClearAll = () => {
    onFiltersChange({
      industry: [],
      location: [],
      employeeRange: [],
      revenueRange: []
    });
  };

  return (
    <aside className="w-80 bg-white border-r border-gray-200 p-6 h-[calc(100vh-140px)] overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-900">Filters</h2>
        <button 
          onClick={handleClearAll}
          className="text-blue-600 hover:text-blue-700"
        >
          Clear all
        </button>
      </div>
      
      <div className="space-y-6">
        <FilterSection
          title="Industry"
          options={[
            'Software Development',
            'Renewable Energy',
            'Healthcare',
            'Logistics',
            'Financial Services',
            'Education Technology'
          ]}
          selected={filters.industry}
          onToggle={(value) => handleToggle('industry', value)}
        />
        
        <FilterSection
          title="Location"
          options={[
            'San Francisco',
            'Austin',
            'Boston',
            'Chicago',
            'New York',
            'Seattle'
          ]}
          selected={filters.location}
          onToggle={(value) => handleToggle('location', value)}
        />
        
        <FilterSection
          title="Company Size"
          options={[
            '100-250',
            '250-500',
            '500-1000',
            '1000+'
          ]}
          selected={filters.employeeRange}
          onToggle={(value) => handleToggle('employeeRange', value)}
        />
        
        <FilterSection
          title="Revenue"
          options={[
            '$5M-$10M',
            '$10M-$50M',
            '$50M-$100M',
            '$100M+'
          ]}
          selected={filters.revenueRange}
          onToggle={(value) => handleToggle('revenueRange', value)}
        />
      </div>
    </aside>
  );
}
