export interface Skill {
  name: string;
  projectIds: string[]; // which projects used this skill
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    icon: 'Code2',
    skills: [
      {
        name: 'Java',
        projectIds: [
          'smart-ward',
          'bank-management',
          'emergency-pay',
          'student-management',
          'car-dodge-game',
        ],
      },
      {
        name: 'C / C++',
        projectIds: [],
      },
      {
        name: 'JavaScript',
        projectIds: [
          'smart-ward',
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'TypeScript',
        projectIds: [
          'finance-dashboard',
        ],
      },
      {
        name: 'Python',
        projectIds: [],
      },
      {
        name: 'HTML / CSS',
        projectIds: [
          'smart-ward',
          'emergency-pay',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'SQL',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
          'emergency-pay',
        ],
      },
    ],
  },

  {
    category: 'Frameworks & Libraries',
    icon: 'Layers',
    skills: [
      {
        name: 'Spring Boot',
        projectIds: [
          'smart-ward',
          'bank-management',
        ],
      },
      {
        name: 'Spring Security',
        projectIds: [
          'smart-ward',
        ],
      },
      {
        name: 'Spring MVC',
        projectIds: [
          'smart-ward',
          'bank-management',
        ],
      },
      {
        name: 'React',
        projectIds: [
          'smart-ward',
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'Vite',
        projectIds: [
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'Tailwind CSS',
        projectIds: [
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'Java AWT / Swing',
        projectIds: [
          'car-dodge-game',
        ],
      },
    ],
  },

  {
    category: 'Core Concepts',
    icon: 'Cpu',
    skills: [
      {
        name: 'OOP',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
          'car-dodge-game',
        ],
      },
      {
        name: 'Exception Handling',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
        ],
      },
      {
        name: 'Collections Framework',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
        ],
      },
      {
        name: 'REST APIs',
        projectIds: [
          'smart-ward',
          'bank-management',
        ],
      },
      {
        name: 'CRUD Operations',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
        ],
      },
      {
        name: 'JDBC',
        projectIds: [
          'bank-management',
          'student-management',
          'emergency-pay',
        ],
      },
      {
        name: 'JWT Authentication',
        projectIds: [
          'smart-ward',
        ],
      },
      {
        name: 'Role-Based Access Control',
        projectIds: [
          'smart-ward',
        ],
      },
      {
        name: 'MVC Architecture',
        projectIds: [
          'smart-ward',
          'bank-management',
        ],
      },
    ],
  },

  {
    category: 'Databases & Tools',
    icon: 'Database',
    skills: [
      {
        name: 'MySQL',
        projectIds: [
          'smart-ward',
          'bank-management',
          'student-management',
          'emergency-pay',
        ],
      },
      {
        name: 'MongoDB',
        projectIds: [
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'Git & GitHub',
        projectIds: [
          'smart-ward',
          'bank-management',
          'emergency-pay',
          'student-management',
          'car-dodge-game',
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'Postman',
        projectIds: [
          'smart-ward',
          'bank-management',
        ],
      },
      {
        name: 'VS Code',
        projectIds: [
          'finance-dashboard',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'IntelliJ IDEA',
        projectIds: [
          'smart-ward',
          'bank-management',
          'emergency-pay',
          'student-management',
        ],
      },
      {
        name: 'Maven',
        projectIds: [
          'smart-ward',
          'bank-management',
          'emergency-pay',
        ],
      },
    ],
  },
];