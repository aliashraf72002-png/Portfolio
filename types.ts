
export type ProjectCategory = 'Web Development' | 'Mobile Apps' | 'Business Projects' | 'Design Projects' | 'Other';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: 'Published' | 'Draft';
  isFeatured: boolean;
  createdAt: number;
  clientName?: string;
  duration?: string;
  role?: string;
}

export interface Profile {
  fullName: string;
  title: string;
  tagline: string;
  bio: string;
  yearsExperience: number;
  location: string;
  email: string;
  phone: string;
  avatar: string;
  cvUrl: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  isVisible: boolean;
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
  years: number;
  isVisible: boolean;
}

export interface Activity {
  id: string;
  type: 'project' | 'profile' | 'security' | 'cv' | 'settings';
  description: string;
  timestamp: number;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  keywords: string[];
  primaryColor: string;
  theme: 'light' | 'dark' | 'auto';
  maintenanceMode: boolean;
  enableAnimations: boolean;
  logoUrl?: string;
  faviconUrl?: string;
}

export interface CVInfo {
  fileName: string;
  fileSize: string;
  uploadDate: number;
  downloads: number;
}

export interface AppState {
  projects: Project[];
  profile: Profile;
  socials: SocialLink[];
  skills: Skill[];
  activities: Activity[];
  settings: SiteSettings;
  cvInfo: CVInfo;
}
