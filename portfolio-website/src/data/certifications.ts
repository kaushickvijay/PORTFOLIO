export type Certificate = {
  id: string;
  /** Issuing organization or learning activity. */
  organization: string;
  /** Short label used on the placeholder artwork. */
  mark: string;
  /** Actual certificate title. Leave empty to show a "To be added" placeholder. */
  title: string;
  /** Example: 'March 2026' */
  date: string;
  category: string;
  /** Example: 'https://...' */
  verificationUrl: string;
  /** Example: '/assets/certificates/microsoft.jpg' */
  image: string;
  /** true means the title shown is the activity name; the exact certificate title is still to be confirmed. */
  titleIsPlaceholder?: boolean;
};

/**
 * CERTIFICATIONS & LEARNING ACTIVITIES
 * Exact certificate titles, credential numbers, dates and verification links were not provided,
 * so they are intentionally left empty and displayed as clearly marked placeholders.
 * Fill in each entry after uploading the real certificate.
 */
export const certifications: Certificate[] = [
  {
    id: 'microsoft',
    organization: 'Microsoft',
    mark: 'Ms',
    title: '',
    date: '',
    category: 'Technology',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'google',
    organization: 'Google',
    mark: 'G',
    title: '',
    date: '',
    category: 'Technology',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'aws',
    organization: 'AWS',
    mark: 'aws',
    title: '',
    date: '',
    category: 'Cloud',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'matlab',
    organization: 'MATLAB',
    mark: 'M',
    title: '',
    date: '',
    category: 'Programming',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'gemini-ai',
    organization: 'Gemini AI',
    mark: 'Ge',
    title: '',
    date: '',
    category: 'Artificial Intelligence',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'google-analytics',
    organization: 'Google Analytics',
    mark: 'GA',
    title: '',
    date: '',
    category: 'Data',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'neuroverse26',
    organization: 'Neuroverse26',
    mark: 'N26',
    title: '',
    date: '',
    category: 'Event',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'agentic-ai',
    organization: 'Agentic AI',
    mark: 'AI',
    title: '',
    date: '',
    category: 'Artificial Intelligence',
    verificationUrl: '',
    image: '',
  },
  {
    id: 'aha-cpr',
    organization: 'American Heart Association',
    mark: 'AHA',
    title: 'Hands-Only CPR',
    date: '',
    category: 'Health & Safety',
    verificationUrl: '',
    image: '',
    /** Title was given as a learning activity; exact certificate title is still to be confirmed. */
    titleIsPlaceholder: true,
  },
];
