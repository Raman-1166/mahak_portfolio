// TODO: Replace these placeholder entries with your real experience.
// Structure is ready — just fill in the real details.

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;      // e.g. "Jan 2024 – May 2024"
  location: string;   // e.g. "Remote" or "Indore, MP"
  type: 'internship' | 'freelance' | 'full-time' | 'part-time' | 'training';
  description: string;
  highlights: string[];
  tags: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;       // CGPA or percentage, optional
  description?: string;
  highlights?: string[];
}

// TODO: Add your real experience here
export const experiences: Experience[] = [
  // Example structure (replace or remove):
  // {
  //   id: 'internship-1',
  //   role: 'Java Developer Intern',
  //   company: 'Company Name',
  //   period: 'Month Year – Month Year',
  //   location: 'City, State / Remote',
  //   type: 'internship',
  //   description: 'What you worked on...',
  //   highlights: ['Achievement 1', 'Achievement 2'],
  //   tags: ['Java', 'Spring Boot'],
  // },
];

// TODO: Add your real education here
export const education: Education[] = [
  {
    id: 'edu-1',
    degree: 'TODO: Your Degree (e.g. B.Tech Computer Science)',
    institution: 'TODO: Your College / University Name',
    period: 'TODO: e.g. 2022 – 2026',
    location: 'TODO: City, State',
    grade: 'TODO: CGPA or %',
    description: 'TODO: Brief description of your program or focus areas',
    highlights: [
      'TODO: Academic achievement or relevant coursework',
      'TODO: Club, project, or leadership role',
    ],
  },
];
