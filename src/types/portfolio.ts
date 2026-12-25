export type ProjectCategory =
  | 'All'
  | 'Web Apps'
  | 'Business Sites'
  | 'E-Commerce'
  | 'PHP & CodeIgniter';

export interface ProfileInfo {
  name: string;
  role: string;
  heroKicker: string;
  heroHeadline: string;
  heroSummary: string;
  location: string;
  availability: string;
  yearsExperience: string;
  responseTime: string;
  phone: string;
  whatsapp: string;
  email: string;
  heroImage: string;
  isPhonePlaceholder: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  url: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  clientType: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  highlights: string[];
  image: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string;
  startingTimeline: string;
}

export interface SkillItem {
  id: string;
  name: string;
  group: 'Frontend' | 'Backend' | 'CMS & Commerce';
  summary: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  projects: ProjectItem[];
  services: ServiceItem[];
  skills: SkillItem[];
}

export interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  createdAt: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}
