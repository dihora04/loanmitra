/**
 * LoanMitra TypeScript Interfaces
 */

export interface Lead {
  id: string;
  fullName: string;
  mobile: string;
  loanType: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'In Progress' | 'Closed';
  timestamp: string;
  cibilScore?: string;
  employmentType?: 'Salaried' | 'Business Owner' | 'Self Employed' | 'Not Working';
  monthlyIncome?: string;
  loanAmount?: string;
  city?: string;
  notes?: string;
}

export interface LoanCategory {
  id: string;
  title: string;
  iconName: 'home' | 'briefcase' | 'rocket' | 'user';
  description: string;
  badge?: string;
  avgInterest: string;
  maxTenure: string;
  highlights: string[];
}

export interface TrustStat {
  id: string;
  title: string;
  numberValue: number;
  suffix: string;
  description: string;
}

export interface WhyChooseFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'search' | 'clock' | 'file-text' | 'eye' | 'map-pin';
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  location: string;
  review: string;
  rating: number;
  avatarUrl: string;
  loanType: string;
  tag: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
