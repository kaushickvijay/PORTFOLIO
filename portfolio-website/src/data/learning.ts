export type LearningItem = {
  title: string;
  description: string;
  /** Icon key used by the roadmap. */
  icon: string;
  status?: 'active' | 'upcoming';
};

export const currentLearning: LearningItem[] = [
  {
    title: 'C Programming',
    description: 'Building strong programming fundamentals, logic and problem-solving.',
    icon: 'c',
    status: 'active',
  },
  {
    title: 'Artificial Intelligence',
    description: 'Exploring core ideas and emerging tools in AI.',
    icon: 'sparkles',
    status: 'active',
  },
  {
    title: 'Data Science',
    description: 'Understanding how data is used to find insights and support decisions.',
    icon: 'chart',
    status: 'active',
  },
  {
    title: 'Programming Fundamentals',
    description: 'Practising logic, structure and clean ways to solve problems.',
    icon: 'code',
    status: 'active',
  },
  {
    title: 'Data Analysis',
    description: 'Learning to read, clean and make sense of data.',
    icon: 'database',
    status: 'active',
  },
];

export const futureLearning: LearningItem[] = [
  {
    title: 'Python',
    description: 'Next step for data science, automation and AI projects.',
    icon: 'python',
    status: 'upcoming',
  },
  {
    title: 'Java',
    description: 'Planned for stronger object-oriented programming skills.',
    icon: 'java',
    status: 'upcoming',
  },
  {
    title: 'HTML & Web Development',
    description: 'Planned for building interactive interfaces and sharing projects online.',
    icon: 'html',
    status: 'upcoming',
  },
];
