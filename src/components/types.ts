export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  employees: number;
  revenue: string;
  founded: number;
  website: string;
  description: string;
  growth: string;
  status: string;
  businessId: string;
  email: string;
  phone: string;
}

export interface Filters {
  industries: string[];
  locations: string[];
  employeeRanges: string[];
  revenueRanges: string[];
  status: string[];
}
