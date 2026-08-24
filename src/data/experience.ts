export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'softwaves-java-trainee',
    role: 'Java Developer Trainee',
    company: 'Softwaves Technologies',
    period: 'Jan 2025 – Jun 2025',
    responsibilities: [
      'Developed backend modules for Java web applications using Core Java, Servlets, and JDBC.',
      'Designed and executed efficient database operations in MySQL to support application functionality.',
      'Strengthened application reliability through validation, sessions, and exception handling.',
    ],
    technologies: [
      'Java',
      'Servlets',
      'JDBC',
      'MySQL',
      'Validation',
      'Session Management',
      'Exception Handling',
    ],
  },
];
