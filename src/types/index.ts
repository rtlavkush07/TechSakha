export interface ServiceModule {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: 'software' | 'web' | 'mobile' | 'marketing' | 'media' | 'design';
  keyFeatures: string[];
  deliverables: string[];
  techStack: string[];
  estimatedTimeline: string;
  featuredMetric: {
    value: string;
    label: string;
  };
  sampleWorkName: string;
  badge?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: 'web' | 'mobile' | 'erp' | 'virtual-tour' | 'ecommerce';
  categoryLabel: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    description: string;
  }[];
  technologies: string[];
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  rating: number;
  projectType: string;
  quote: string;
  outcome: string;
}

export interface TechnologyItem {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'database' | 'cloud' | 'marketing';
  description: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  selectedModule: string;
  projectBudget: string;
  estimatedTimeline: string;
  projectDescription: string;
}
