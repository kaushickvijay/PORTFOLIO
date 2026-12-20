export type SkillLevel = 'Beginner' | 'Learning' | 'Intermediate';

export type Skill = {
  name: string;
  level: SkillLevel;
  /** Icon key used by the skill card. See components/TechIcon.tsx for the available keys. */
  icon: string;
  note?: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: 'code' | 'globe' | 'chart' | 'wrench';
  skills: Skill[];
};

/**
 * Add new skills by appending an object to the right group.
 * Add a new group by copying a block. No percentages are shown by design.
 * Levels are your own self-assessment: Beginner, Learning or Intermediate.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    description: 'Learning the fundamentals and building logic step by step.',
    icon: 'code',
    skills: [
      { name: 'C', level: 'Beginner', icon: 'c' },
      { name: 'C++', level: 'Learning', icon: 'cpp' },
      { name: 'Java', level: 'Learning', icon: 'java' },
      { name: 'Python', level: 'Learning', icon: 'python' },
    ],
  },
  {
    title: 'Web',
    description: 'Starting the journey into building for the web.',
    icon: 'globe',
    skills: [{ name: 'HTML', level: 'Learning', icon: 'html' }],
  },
  {
    title: 'Data',
    description: 'Exploring how data becomes insight.',
    icon: 'chart',
    skills: [{ name: 'Data Analysis', level: 'Learning', icon: 'data' }],
  },
  {
    title: 'Tools',
    description: 'Everyday tools I use to write, test and learn.',
    icon: 'wrench',
    skills: [
      { name: 'Visual Studio Code', level: 'Learning', icon: 'vscode' },
      { name: 'Claude', level: 'Learning', icon: 'claude' },
    ],
  },
];

export const levelStyles: Record<SkillLevel, string> = {
  Beginner: 'bg-sky-500/10 text-sky-500 border-sky-500/20 dark:text-sky-300',
  Learning: 'bg-accent/10 text-accent border-accent/25',
  Intermediate: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25 dark:text-emerald-300',
};
