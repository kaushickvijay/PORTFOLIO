/**
 * CENTRAL PROFILE DATA
 * Edit this file to update your personal information across the whole site.
 * Fields that are empty show a clearly marked placeholder instead of invented data.
 */

export type NavItem = { label: string; id: string };

export const profile = {
  name: 'D Kaushick Vijay',
  displayName: 'D KAUSHICK VIJAY',
  shortName: 'Kaushick',
  monogram: 'DKV',
  title: 'AI & Data Science Student',
  tagline: 'Future Data Scientist',
  college: 'KPR Institute of Engineering and Technology',
  department: 'Artificial Intelligence and Data Science',
  year: 'First Year',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'kaushickvijay456@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaushick-vijay-d-5b6128450',
  /** Add your GitHub profile URL here, for example: https://github.com/your-username */
  githubUrl: '',
  /** Add your GitHub username here (without the @). The GitHub section turns on automatically. */
  githubUsername: '',
  domain: 'kaushickvijay.com',
  /** Example: '/assets/profile.jpg' (put the file in the public/assets folder). */
  profilePhoto: '',
  /** Example: '/resume.pdf' (put your PDF in the public folder). */
  resumeUrl: '',

  roles: [
    'AI & Data Science Student',
    'Future Data Scientist',
    'C Programmer',
    'Technology Enthusiast',
  ],

  hero: {
    headline: 'Building Tomorrow Through Code, Creativity and Intelligence.',
    intro:
      "Hello, I'm Kaushick Vijay, an Artificial Intelligence and Data Science student at KPR Institute of Engineering and Technology. I'm passionate about programming, technology and developing practical solutions to real-world challenges.",
  },

  about: [
    "I'm D Kaushick Vijay, a first-year Artificial Intelligence and Data Science student at KPR Institute of Engineering and Technology.",
    'I have a strong interest in programming, technology and problem-solving. During my first year, I explored practical project development and created a Women\'s Safety SOS Alarm and a Real-Life Earthquake Alarm prototype.',
    'I enjoy learning programming concepts, exploring emerging technologies and turning ideas into practical solutions.',
    'My long-term ambition is to become a professional Data Scientist and contribute to meaningful technological innovations.',
  ],

  goals: {
    main: 'Become a professional Data Scientist.',
    supporting: [
      'Develop strong programming skills.',
      'Learn Artificial Intelligence.',
      'Explore Data Science.',
      'Improve problem-solving.',
      'Develop practical projects.',
      'Continuously learn new technologies.',
    ],
  },

  achievement: {
    prize: 'Second Prize',
    event: 'College Hackathon',
    project: 'Real-Life Earthquake Alarm',
    /** Example: '2026' */
    year: '',
    description:
      'Awarded Second Prize in the college hackathon for the Real-Life Earthquake Alarm prototype.',
    /** Example: ['/assets/achievements/event-1.jpg', '/assets/achievements/event-2.jpg'] */
    photos: [] as string[],
  },

  /**
   * Spoken languages. Add entries like { name: 'English', level: 'Fluent' } when ready.
   * Leave the list empty to show the "to be added" placeholder. Your languages are not assumed.
   */
  languages: [] as { name: string; level: string }[],
};

export const navItems: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Learning', id: 'learning' },
  { label: 'Contact', id: 'contact' },
];

/**
 * Contact form endpoint.
 * Recommended: create a free Formspree form and put its endpoint in a local `.env` file:
 *   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
 * The form shows an honest "not connected yet" message until this value is set.
 */
export const contactFormEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim();
