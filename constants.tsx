
import { AppState, Profile, Project, SocialLink, Skill, SiteSettings, Activity, CVInfo } from './types';

export const INITIAL_PROFILE: Profile = {
  fullName: "Luca DCZ",
  title: "Frontend Developer",
  tagline: "I'm a frontend developer based in Italy, I'll help you build beautiful websites your users will love.",
  bio: "Highly skilled developer with over 5 years of experience in creating modern user interfaces. Focused on performance, accessibility, and high-end design aesthetics.",
  yearsExperience: 5,
  location: "Milan, Italy",
  email: "hello@lucadcz.io",
  phone: "+39 123 456 7890",
  avatar: "https://picsum.photos/id/64/800/800",
  cvUrl: "#"
};

export const INITIAL_SOCIALS: SocialLink[] = [
  { id: '1', platform: 'GitHub', url: 'https://github.com', isVisible: true },
  { id: '2', platform: 'LinkedIn', url: 'https://linkedin.com', isVisible: true },
  { id: '3', platform: 'Twitter', url: 'https://twitter.com', isVisible: true },
  { id: '4', platform: 'Instagram', url: 'https://instagram.com', isVisible: false }
];

export const INITIAL_SKILLS: Skill[] = [
  { id: '1', name: 'React', category: 'Frontend', level: 'Expert', years: 5, isVisible: true },
  { id: '2', name: 'TypeScript', category: 'Frontend', level: 'Expert', years: 4, isVisible: true },
  { id: '3', name: 'Node.js', category: 'Backend', level: 'Advanced', years: 3, isVisible: true },
  { id: '4', name: 'Tailwind CSS', category: 'Design', level: 'Expert', years: 4, isVisible: true },
];

export const INITIAL_SETTINGS: SiteSettings = {
  siteTitle: "Luca DCZ | Elite Portfolio",
  siteDescription: "Professional portfolio showcasing top-tier frontend development projects.",
  keywords: ["developer", "portfolio", "react", "frontend"],
  primaryColor: "#8b5cf6",
  theme: "light",
  maintenanceMode: false,
  enableAnimations: true
};

export const INITIAL_CV: CVInfo = {
  fileName: "Luca_DCZ_Resume_2026.pdf",
  fileSize: "1.2 MB",
  uploadDate: Date.now() - 2592000000, // 30 days ago
  downloads: 42
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Elite Commerce Platform',
    category: 'Web Development',
    shortDescription: 'High-performance headless e-commerce built with Next.js.',
    fullDescription: 'A fully responsive e-commerce application featuring real-time inventory tracking, stripe integration, and an ultra-modern aesthetic.',
    technologies: ['Next.js', 'Stripe', 'Tailwind'],
    thumbnail: 'https://picsum.photos/id/20/800/600',
    gallery: [],
    liveUrl: 'https://example.com',
    status: 'Published',
    isFeatured: true,
    createdAt: Date.now()
  }
];

export const INITIAL_ACTIVITIES: Activity[] = [
  { id: 'a1', type: 'project', description: 'Published Elite Commerce Platform', timestamp: Date.now() }
];

export const APP_STORAGE_KEY = 'elite_portfolio_cms_data';
