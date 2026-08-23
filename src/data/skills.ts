export interface Skill {
  name: string;
  projectIds: string[]; // which projects used this skill
}

export interface SkillCategory {
  category: string;
  icon: string; // lucide icon name as string
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    icon: 'Code2',
    skills: [
      { name: 'Java', projectIds: ['smart-ward', 'gamegrid-sports'] },
      { name: 'C / C++', projectIds: [] },
      { name: 'JavaScript', projectIds: ['emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'TypeScript', projectIds: ['emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'Python', projectIds: [] },
      { name: 'HTML / CSS', projectIds: ['emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'SQL', projectIds: ['smart-ward'] },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: 'Layers',
    skills: [
      { name: 'Spring Boot', projectIds: ['smart-ward'] },
      { name: 'React', projectIds: ['smart-ward', 'emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'Vite', projectIds: ['emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'Tailwind CSS', projectIds: ['emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'Java AWT / Swing', projectIds: [] },
    ],
  },
  {
    category: 'Core Concepts',
    icon: 'Cpu',
    skills: [
      { name: 'OOP', projectIds: ['smart-ward'] },
      { name: 'Exception Handling', projectIds: ['smart-ward'] },
      { name: 'Collections Framework', projectIds: ['smart-ward'] },
      { name: 'REST APIs', projectIds: ['smart-ward'] },
      { name: 'JWT Auth', projectIds: ['smart-ward'] },
      { name: 'RBAC', projectIds: ['smart-ward'] },
    ],
  },
  {
    category: 'Databases & Tools',
    icon: 'Database',
    skills: [
      { name: 'MySQL', projectIds: ['smart-ward'] },
      { name: 'JDBC', projectIds: ['smart-ward'] },
      { name: 'Git & GitHub', projectIds: ['smart-ward', 'emergency-pay', 'study-planner', 'gamegrid-sports'] },
      { name: 'VS Code', projectIds: [] },
      { name: 'IntelliJ IDEA', projectIds: ['smart-ward'] },
      { name: 'Postman', projectIds: ['smart-ward'] },
    ],
  },
];
