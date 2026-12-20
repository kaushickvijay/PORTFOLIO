export type EducationItem = {
  id: string;
  institution: string;
  department?: string;
  year?: string;
  location?: string;
  /** Leave empty to show "To be added". */
  admissionYear?: string;
  /** Leave empty to show "To be added". */
  graduationYear?: string;
  current: boolean;
  note?: string;
  placeholder?: boolean;
};

export const education: EducationItem[] = [
  {
    id: 'kpr',
    institution: 'KPR Institute of Engineering and Technology',
    department: 'Artificial Intelligence and Data Science',
    year: 'First Year',
    location: 'Coimbatore, Tamil Nadu, India',
    admissionYear: '',
    graduationYear: '',
    current: true,
    note: 'Currently pursuing my first year in Artificial Intelligence and Data Science.',
  },
  {
    id: 'previous',
    institution: 'Previous Education — To be added',
    current: false,
    placeholder: true,
    note: 'Add your school or previous institution, years and qualification in src/data/education.ts.',
  },
];
