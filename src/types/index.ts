export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  location: string;
  employees: string;
  revenue?: string;
  website?: string;
  founded?: string;
}

export interface Vacancy {
  id: string;
  title: string;
  company: string;
  companyId?: string;
  location: string;
  type: string;
  duration: string;
  description: string;
  requirements?: string[];
  salary?: string;
  applicationDeadline?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  companyId: string;
  companyName: string;
  vacancyId?: string;
  cvUrl: string;
  documentsUrl: string[];
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: Date;
  updatedAt?: Date;
  companyNotes?: string;
}

export type Page = 'home' | 'about' | 'vacancies' | 'dashboard';