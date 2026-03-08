import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Filters } from './types';

interface FiltersPanelProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

interface FilterSectionProps {
  title: string;
  options: { value: string; label: string; count?: number }[];
  selected: string[];
  onToggle: (value: string) => void;
}

function FilterSection({ title, options, selected, onToggle }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="pb-6 border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between mb-4 text-gray-900"
      >
        <span>{title}</span>
        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {isOpen && (
        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option.value}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selected.includes(option.value)}
                  onChange={() => onToggle(option.value)}
                  className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                />
                <span className="text-gray-700 group-hover:text-gray-900">
                  {option.label}
                </span>
              </div>
              {option.count && (
                <span className="text-gray-400 text-sm">{option.count}</span>
              )}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function FiltersPanel({ filters, onFiltersChange }: FiltersPanelProps) {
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
      industries: [],
      locations: [],
      employeeRanges: [],
      revenueRanges: [],
      status: []
    });
  };

  const activeFiltersCount = Object.values(filters).flat().length;

  return (
    <aside className="w-80 bg-white border-r border-gray-200 h-[calc(100vh-88px)] overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-gray-900 mb-1">Filters</h2>
            {activeFiltersCount > 0 && (
              <p className="text-emerald-600 text-sm">{activeFiltersCount} active</p>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={handleClearAll}
              className="text-gray-600 hover:text-gray-900 text-sm"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="space-y-6">
          <FilterSection
            title="Industry"
            options={[
              { value: 'Mobile Gaming', label: 'Mobile Gaming', count: 142 },
              { value: 'Food Delivery', label: 'Food Delivery', count: 89 },
              { value: 'Virtual Reality', label: 'Virtual Reality', count: 56 },
              { value: 'Healthcare Technology', label: 'Healthcare Technology', count: 234 },
              { value: 'Office Solutions', label: 'Office Solutions', count: 178 },
              { value: 'Wearable Technology', label: 'Wearable Technology', count: 67 }
            ]}
            selected={filters.industries}
            onToggle={(value) => handleToggle('industries', value)}
          />

          <FilterSection
            title="Location"
            options={[
              { value: 'Helsinki', label: 'Helsinki', count: 8542 },
              { value: 'Tampere', label: 'Tampere', count: 2341 },
              { value: 'Oulu', label: 'Oulu', count: 1876 },
              { value: 'Turku', label: 'Turku', count: 2109 },
              { value: 'Espoo', label: 'Espoo', count: 3456 },
              { value: 'Vantaa', label: 'Vantaa', count: 1987 }
            ]}
            selected={filters.locations}
            onToggle={(value) => handleToggle('locations', value)}
          />

          <FilterSection
            title="Company Size"
            options={[
              { value: '1-10', label: '1-10 employees', count: 12450 },
              { value: '11-50', label: '11-50 employees', count: 5678 },
              { value: '51-200', label: '51-200 employees', count: 2341 },
              { value: '201-500', label: '201-500 employees', count: 892 },
              { value: '501-1000', label: '501-1000 employees', count: 234 },
              { value: '1000+', label: '1000+ employees', count: 156 }
            ]}
            selected={filters.employeeRanges}
            onToggle={(value) => handleToggle('employeeRanges', value)}
          />

          <FilterSection
            title="Revenue"
            options={[
              { value: '<1M', label: 'Under €1M', count: 8234 },
              { value: '1M-10M', label: '€1M - €10M', count: 4567 },
              { value: '10M-50M', label: '€10M - €50M', count: 1892 },
              { value: '50M-100M', label: '€50M - €100M', count: 456 },
              { value: '100M-500M', label: '€100M - €500M', count: 234 },
              { value: '>500M', label: 'Over €500M', count: 89 }
            ]}
            selected={filters.revenueRanges}
            onToggle={(value) => handleToggle('revenueRanges', value)}
          />

          <FilterSection
            title="Status"
            options={[
              { value: 'Active', label: 'Active', count: 18234 },
              { value: 'Growing', label: 'Growing', count: 5678 },
              { value: 'Stable', label: 'Stable', count: 8901 },
              { value: 'Declining', label: 'Declining', count: 1234 }
            ]}
            selected={filters.status}
            onToggle={(value) => handleToggle('status', value)}
          />
        </div>
      </div>
    </aside>
  );
}
