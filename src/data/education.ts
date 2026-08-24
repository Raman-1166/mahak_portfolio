export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  percentage?: string;
  icon?: string;
}

export const educationList: Education[] = [
  {
    id: 'edu-mca',
    degree: 'Master of Computer Application (MCA - AIML)',
    institution: 'Oriental University, Indore',
    period: '2023 – 2025',
    icon: '🎓',
  },
  {
    id: 'edu-bsc',
    degree: 'Bachelor of Science (Computer Science)',
    institution: 'Vikram University, Ujjain',
    period: '2020 – 2023',
    icon: '🎓',
  },
  {
    id: 'edu-xii',
    degree: 'XII – MP Board',
    institution: 'Govt. Sharda Boys Higher Secondary School, Shujalpur',
    period: '2019 – 2020',
    percentage: '63.8%',
    icon: '📚',
  },
  {
    id: 'edu-x',
    degree: 'X – MP Board',
    institution: 'Saraswati Vidya Mandir H.S School, Shujalpur',
    period: '2017 – 2018',
    percentage: '87.4%',
    icon: '📚',
  },
];
