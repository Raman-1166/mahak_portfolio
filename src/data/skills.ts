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
          'online-learning-system',
          'vehicle-rental-system',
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
          'emergency-pay',
          'jan-suraksha',
          'campus-navigator',
        ],
      },
      {
        name: 'SQL',
        projectIds: [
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
          'online-learning-system',
          'vehicle-rental-system',
          'bank-management',
        ],
      },
      {
        name: 'Spring Security',
        projectIds: [],
      },
      {
        name: 'Spring MVC',
        projectIds: [
          'bank-management',
        ],
      },
      {
        name: 'React',
        projectIds: [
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
          'bank-management',
          'student-management',
          'car-dodge-game',
        ],
      },
      {
        name: 'Exception Handling',
        projectIds: [
          'bank-management',
          'student-management',
        ],
      },
      {
        name: 'Collections Framework',
        projectIds: [
          'bank-management',
          'student-management',
        ],
      },
      {
        name: 'REST APIs',
        projectIds: [
          'online-learning-system',
          'bank-management',
        ],
      },
      {
        name: 'CRUD Operations',
        projectIds: [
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
        projectIds: [],
      },
      {
        name: 'Role-Based Access Control',
        projectIds: [],
      },
      {
        name: 'MVC Architecture',
        projectIds: [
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
          'online-learning-system',
          'vehicle-rental-system',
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
          'online-learning-system',
          'vehicle-rental-system',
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
          'online-learning-system',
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
          'online-learning-system',
          'vehicle-rental-system',
          'bank-management',
          'emergency-pay',
          'student-management',
        ],
      },
      {
        name: 'Maven',
        projectIds: [
          'online-learning-system',
          'vehicle-rental-system',
          'bank-management',
          'emergency-pay',
        ],
      },
    ],
  },
];