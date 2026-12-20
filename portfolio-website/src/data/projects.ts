export type DetailBlock = {
  label: string;
  text: string;
  /** true shows a clearly marked "To be added" placeholder block. */
  placeholder?: boolean;
};

export type Project = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  achievement?: string;
  tags: string[];
  /** Visual theme for the built-in placeholder cover art. */
  motif: 'sos' | 'quake';
  /** Example: '/assets/projects/sos.jpg' */
  image: string;
  /** Leave empty while unavailable. */
  githubUrl: string;
  /** Leave empty while unavailable. */
  demoUrl: string;
  details: DetailBlock[];
};

/**
 * PROJECT DATA
 * Only confirmed facts are written below. Unknown details are marked as placeholders.
 * Replace the placeholder text as you confirm each detail.
 */
export const projects: Project[] = [
  {
    id: 'sos-alarm',
    number: '01',
    title: "Women's Safety SOS Alarm",
    shortTitle: 'SOS Alarm',
    summary:
      'A project focused on women’s safety, designed to provide an emergency alert mechanism.',
    tags: ["Women's Safety", 'Emergency Alert', 'Alarm', 'Prototype'],
    motif: 'sos',
    image: '',
    githubUrl: '',
    demoUrl: '',
    details: [
      {
        label: 'Problem Statement',
        text: 'Women’s safety is an important real-world concern. This project looks at a practical way to provide an emergency alert when it is needed.',
      },
      {
        label: 'Project Objective',
        text: 'To design an alarm project focused on women’s safety that provides an emergency alert mechanism.',
      },
      {
        label: 'Proposed Solution',
        text: 'A Women’s Safety SOS Alarm built around an emergency alert mechanism. The full working explanation will be added here once confirmed.',
      },
      {
        label: 'Features',
        text: 'Emergency alert mechanism. A complete feature list is to be added.',
        placeholder: true,
      },
      {
        label: 'Hardware / Software Technologies',
        text: 'Hardware components and software tools are to be added. No specifications are confirmed yet.',
        placeholder: true,
      },
      {
        label: 'Development Process',
        text: 'The step-by-step development process is to be added.',
        placeholder: true,
      },
      {
        label: 'My Contribution',
        text: 'Details of my specific contribution are to be added.',
        placeholder: true,
      },
      {
        label: 'Future Improvements',
        text: 'Planned future improvements are to be added.',
        placeholder: true,
      },
    ],
  },
  {
    id: 'earthquake-alarm',
    number: '02',
    title: 'Real-Life Earthquake Alarm',
    shortTitle: 'Earthquake Alarm',
    summary:
      'A real-life earthquake alarm prototype developed during a college hackathon. It received Second Prize in the college hackathon.',
    achievement: 'Second Prize — College Hackathon',
    tags: ['Prototype', 'Hackathon', 'Alarm', 'Second Prize'],
    motif: 'quake',
    image: '',
    githubUrl: '',
    demoUrl: '',
    details: [
      {
        label: 'Problem Statement',
        text: 'Earthquakes can happen without warning. A real-life earthquake alarm prototype was developed during a college hackathon to explore an early alert solution.',
      },
      {
        label: 'Project Objective',
        text: 'To develop a real-life earthquake alarm prototype during a college hackathon.',
      },
      {
        label: 'Achievement',
        text: 'Second Prize in the college hackathon for the Real-Life Earthquake Alarm prototype.',
      },
      {
        label: 'Working Principle',
        text: 'The working principle is to be added. Sensor type and detection method are not confirmed yet.',
        placeholder: true,
      },
      {
        label: 'Components',
        text: 'Component names and specifications are to be added.',
        placeholder: true,
      },
      {
        label: 'Technologies',
        text: 'Programming languages and software tools used are to be added.',
        placeholder: true,
      },
      {
        label: 'Development Process',
        text: 'Developed as a working prototype during a college hackathon. Detailed build steps are to be added.',
      },
      {
        label: 'My Contribution',
        text: 'Details of my specific role and contribution are to be added.',
        placeholder: true,
      },
      {
        label: 'Future Improvements',
        text: 'Planned future improvements are to be added.',
        placeholder: true,
      },
    ],
  },
];
