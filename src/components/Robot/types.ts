export type RobotAction =
  | 'GLIDE_DOWN'
  | 'GLIDE_UP'
  | 'HOVER_IDLE'
  | 'CODING'
  | 'SCANNING'
  | 'SKILLS_ORBS'
  | 'DATABASE_LINK'
  | 'VICTORY';

export interface SectionBadgeConfig {
  text: string;
  themeColor: string;
  glowColor: string;
}

export const SECTION_BADGES: Record<string, SectionBadgeConfig> = {
  hero: {
    text: 'JVM Engine // Online',
    themeColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
  },
  about: {
    text: 'Architecture Diagnostics',
    themeColor: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
  },
  skills: {
    text: 'Spring Boot & Java Stack',
    themeColor: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.4)',
  },
  backend: {
    text: 'REST API & Microservices',
    themeColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
  },
  database: {
    text: 'MySQL & ACID Transactions',
    themeColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
  },
  projects: {
    text: 'Production Deployments',
    themeColor: '#6366f1',
    glowColor: 'rgba(99, 102, 241, 0.4)',
  },
  contact: {
    text: 'Ready to Build',
    themeColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.5)',
  },
};
