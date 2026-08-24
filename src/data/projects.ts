export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  tags: string[];
  category: ('Full-Stack' | 'Frontend' | 'Java' | 'All')[];
  github: string;
  demo: string;
  featured: boolean;
  color: string;
}

export const projects: Project[] = [
  {
    id: 'smart-ward',
    title: 'Smart Ward Management',
    subtitle: 'Hospital Management Platform',
    description:
      'A comprehensive hospital management platform that optimizes ward allocation, tracks patient status in real-time, manages staff assignments, and handles citizen feedback.',
    problem:
      'Hospital ward management was largely manual — staff had no real-time view of bed occupancy, patient transfer requests were tracked on paper, and citizen feedback had no digital channel, leading to inefficiencies and delays in critical care decisions.',
    solution:
      'Built a full-stack platform with role-based access (admin, staff, citizen), a real-time ward occupancy dashboard, patient tracking system, staff assignment management, and an integrated citizen feedback module — all communicating through a secure Spring Boot REST API.',
    architecture: [
      'Spring Boot REST API',
      'React + Vite Frontend',
      'MySQL Database',
      'JWT Authentication',
      'Role-Based Access Control',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST API', 'JWT'],
    category: ['Full-Stack', 'Java'],
    github: 'https://github.com/Raman-1166/smart-ward-management',
    demo: 'https://smart-ward-management.onrender.com',
    featured: true,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'bank-management',
    title: 'Bank Management System',
    subtitle: 'Banking & Transaction Management Platform',
    description:
      'A backend-focused banking management system that manages customers, accounts, deposits, withdrawals, money transfers, and transaction records through a secure REST API.',
    problem:
      'Traditional banking operations require reliable handling of customer accounts, balances, and financial transactions. Managing deposits, withdrawals, transfers, and transaction records manually can lead to errors, inconsistent balances, and poor transaction tracking.',
    solution:
      'Built a Spring Boot REST API that manages customers and bank accounts, processes deposits and withdrawals, performs account-to-account money transfers, and maintains transaction records using JDBC and MySQL. The application follows a layered architecture with Controller, Service, DAO, and Database layers.',
    architecture: [
      'Spring Boot REST API',
      'Java',
      'JDBC',
      'MySQL Database',
      'Controller-Service-DAO Architecture',
      'Postman API Testing',
    ],
    tags: ['Java', 'Spring Boot', 'JDBC', 'MySQL', 'REST API', 'Postman'],
    category: ['Full-Stack', 'Java', 'Spring Boot'],
    github: 'https://github.com/Raman-1166/Bank-Management-System',
    demo: '',
    featured: true,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'emergency-pay',
    title: 'Emergency Pay Dashboard',
    subtitle: 'Financial Analytics Dashboard',
    description:
      'An intuitive and responsive financial dashboard designed for tracking emergency compensation, managing secure payment flows, and generating real-time analytical reports.',
    problem:
      'Emergency compensation tracking lacked a unified interface — teams needed a clear view of payment status, pending claims, and trend analytics in one place instead of scattered across spreadsheets.',
    solution:
      'Designed a React dashboard with chart-powered analytics, clear payment-status cards, and a component architecture that makes financial state immediately scannable without cognitive overload.',
    architecture: [
      'React + Vite',
      'Tailwind CSS',
      'Chart Components',
      'Component-Driven Design',
    ],
    tags: ['React', 'Tailwind CSS', 'Vite', 'Dashboard', 'Analytics'],
    category: ['Frontend'],
    github: 'https://github.com/Raman-1166/EmergencyPay',
    demo: 'https://emergencypay-dashboard-5i2p.onrender.com',
    featured: true,
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'study-planner',
    title: 'Smart Study Planner',
    subtitle: 'Student Productivity Tool',
    description:
      'An intelligent study planner that helps students organize study tasks, schedule sessions, track subject progress, and boost productivity with customized learning tools.',
    problem:
      'Students lacked a structured tool to plan and track study sessions across subjects — most used paper planners or generic to-do apps with no study-specific features like subject-wise tracking or session scheduling.',
    solution:
      'Built a React app with session scheduling, subject progress tracking, and a productivity-focused UI that reduces cognitive load when planning study time — keeping the interface fast and distraction-free.',
    architecture: [
      'React + Vite',
      'Tailwind CSS',
      'LocalStorage Persistence',
      'Component Architecture',
    ],
    tags: ['React', 'Tailwind CSS', 'Vite', 'Productivity'],
    category: ['Frontend'],
    github: 'https://github.com/Raman-1166/smart-study-planner',
    demo: 'https://smart-study-planner-rho-two.vercel.app/',
    featured: false,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'gamegrid-sports',
    title: 'GameGrid Sports',
    subtitle: 'College Sports Event Platform',
    description:
      'Official sports tournament and event management platform for CDGI with dynamic event schedules, active tournament filtering, live house leaderboards, and secure multi-role logins.',
    problem:
      "CDGI's sports events were announced via notice boards and WhatsApp groups — no central platform existed for schedules, results, or house leaderboards, making tracking chaotic for 1000+ students.",
    solution:
      'Developed a full event management platform with multi-role authentication (admin/student/spectator), real-time tournament bracket views, dynamic event filtering, and live house points leaderboards updated by admins.',
    architecture: [
      'React + Vite',
      'Tailwind CSS',
      'Multi-Role Auth Flow',
      'Dynamic Routing',
    ],
    tags: ['React', 'Tailwind CSS', 'Vite', 'Sports Management', 'Multi-Role Auth'],
    category: ['Full-Stack'],
    github: 'https://github.com/Raman-1166/cdgi-gamegrid',
    demo: 'https://cdgi-gamegrid.vercel.app/',
    featured: true,
    color: 'from-orange-500 to-rose-600',
  },
];

export const categories = ['All', 'Full-Stack', 'Frontend', 'Java'] as const;
export type Category = (typeof categories)[number];
