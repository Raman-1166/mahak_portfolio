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
    id: 'online-learning-system',
    title: 'ONLINE LEARNING MANAGEMENT SYSTEM',
    subtitle: 'Modular E-Learning & Course Enrollment Architecture',
    description:
      'Layered Spring Boot architecture separating student, course, and enrollment management into independent, testable modules with RESTful API communication. Implemented a Spring Data JPA + Hibernate persistence layer, reducing data-access boilerplate by ~40% across 7 service modules.',
    problem:
      'Educational institutions often deal with fragmented systems for managing student records, course catalogs, and enrollment workflows. Without a modular backend and clean separation of concerns, managing high enrollment volumes leads to code coupling, data integrity issues, and cumbersome database queries.',
    solution:
      'Architected a modular Spring Boot RESTful application that decouples student, course, and enrollment domains. Leveraged Spring Data JPA and Hibernate ORM for efficient persistence with optimized query execution, transaction boundaries, and clean DTO-based service layer communication.',
    architecture: [
      'Spring Boot REST API',
      'Spring Data JPA & Hibernate ORM',
      'Layered Architecture (Controller, Service, Repository)',
      'MySQL Relational Database',
      'DTO & Data Validation Layer',
      'Maven Build & Dependency Management',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'REST API',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'Maven',
    ],
    category: ['Java', 'Full-Stack'],
    github: 'https://github.com/mahakurjane246/Online-Learning-Management-System',
    demo: '',
    featured: true,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'vehicle-rental-system',
    title: 'VEHICLE RENTAL & BOOKING SYSTEM',
    subtitle: 'Distributed Microservices & Service Discovery Platform',
    description:
      'Microservices-based system with Eureka service discovery and OpenFeign for inter-service communication, eliminating hard-coded IPs/ports and reducing service coupling by ~30% across 7 independent services. Centralized API Gateway handles unified routing for 100+ simulated booking and payment transactions.',
    problem:
      'Monolithic vehicle rental applications suffer from single-point-of-failure vulnerabilities, difficult scalability during peak rental seasons, and tightly coupled services that make independent deployment of booking, vehicle inventory, and payment systems nearly impossible.',
    solution:
      'Engineered a robust microservices architecture using Spring Cloud Netflix Eureka for dynamic service discovery and OpenFeign declarative clients for seamless RPC-style communication. Integrated a centralized Spring Cloud API Gateway for unified routing, load distribution, and security across 7 decoupled microservices handling 100+ simulated concurrent transactions.',
    architecture: [
      'Spring Cloud Eureka Service Discovery',
      'OpenFeign Inter-Service Communication',
      'Spring Cloud API Gateway Unified Routing',
      'Spring Boot Microservices (7 Services)',
      'MySQL Distributed Persistence',
      'Maven Multi-Module Build Architecture',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'Eureka',
      'OpenFeign',
      'API Gateway',
      'MySQL',
      'Maven',
    ],
    category: ['Java', 'Full-Stack'],
    github: 'https://github.com/mahakurjane246/Vehicle-Rental-Booking-System',
    demo: '',
    featured: true,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'bank-management',
    title: 'BANK MANAGEMENT SYSTEM',
    subtitle: 'Banking & Transaction Management Platform',
    description:
      'A backend-focused banking management system that manages customers, accounts, deposits, withdrawals, money transfers, and transaction records through a secure REST API and MySQL database, integrated with an interactive live deployed frontend.',
    problem:
      'Traditional banking operations require reliable handling of customer accounts, balances, and financial transactions. Managing deposits, withdrawals, transfers, and transaction records manually can lead to errors, inconsistent balances, and poor transaction tracking.',
    solution:
      'Built a Spring Boot REST API that manages customers and bank accounts, processes deposits and withdrawals, performs account-to-account money transfers, and maintains transaction records using JDBC and MySQL. The application follows a layered architecture with Controller, Service, DAO, and Database layers, deployed with an interactive frontend.',
    architecture: [
      'Spring Boot REST API',
      'Java',
      'JDBC Persistence Layer',
      'MySQL Relational Database',
      'Controller-Service-DAO Architecture',
      'React + Vercel Live Deployment',
      'Postman API Testing',
    ],
    tags: ['Java', 'Spring Boot', 'JDBC', 'MySQL', 'REST API', 'Postman'],
    category: ['Full-Stack', 'Java'],
    github: '',
    demo: 'https://bank-management-system-one-mu.vercel.app/',
    featured: true,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'emergency-pay',
    title: 'EMERGENCY PAY DASHBOARD',
    subtitle: 'Financial Analytics & Compensation Dashboard',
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
    github: '',
    demo: 'https://emergencypay-dashboard-5i2p.onrender.com',
    featured: false,
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'study-planner',
    title: 'SMART STUDY PLANNER',
    subtitle: 'Student Productivity & Study Tracker',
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
    github: '',
    demo: 'https://smart-study-planner-rho-two.vercel.app/',
    featured: false,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'gamegrid-sports',
    title: 'GAMEGRID SPORTS',
    subtitle: 'College Sports Event & Tournament Platform',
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
    github: '',
    demo: 'https://cdgi-gamegrid.vercel.app/',
    featured: false,
    color: 'from-orange-500 to-rose-600',
  },
];

export const categories = ['All', 'Java', 'Full-Stack', 'Frontend'] as const;
export type Category = (typeof categories)[number];
