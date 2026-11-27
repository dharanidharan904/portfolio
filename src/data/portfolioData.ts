export type ThemeMode = 'paper' | 'charcoal';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: 'Database Systems' | 'Security & Blockchain';
  focusArea: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
  githubUrl: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  category: 'Sports & Co-Curricular' | 'Academic';
  organization: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  domain: 'Academic & Core' | 'Programming' | 'Productivity';
  status: string;
  skills: string[];
  description: string;
}

export interface SkillGroup {
  name: string;
  subtitle: string;
  items: { label: string; detail: string }[];
}

export interface EducationEntry {
  period: string;
  institution: string;
  degree: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface InternshipEntry {
  company: string;
  role: string;
  course: string;
  summary: string;
}

export const PROFILE = {
  monogram: 'D.',
  brandCode: 'DHARANIDHARAN',
  name: 'Dharanidharan',
  shortRole: 'B.E. Computer Science & Engineering · Full-Stack & Database Developer',
  headlineLead: 'Building reliable software with',
  headlineEmphasis: 'clarity & structure.',
  objective:
    'Motivated and enthusiastic engineer demonstrating a strong work ethic and creative problem-solving ability, seeking to apply full-stack development skills in a dynamic engineering environment.',
  university: 'V.S.B Engineering College, Karur',
  degree: 'B.E. Computer Science and Engineering (BE.CSE)',
  graduation: '2024 – 2028 · CGPA 8.26',
  location: 'Karur / Erode, Tamil Nadu',
  availability: 'Open to Internships & Full-Stack Developer Roles',
  email: 'dharanidharan84044@gmail.com',
  phone: '6385945652',
  githubHandle: 'dharani92.GitHub.com',
  github: 'https://github.com/dharani92',
  linkedinHandle: 'dharani392006.linked-in',
  linkedin: 'https://www.linkedin.com/in/dharani392006',
  hobby: 'Exploring new technologies on the LinkedIn platform daily.',
  stats: [
    { label: 'B.E. CSE CGPA', value: '8.26' },
    { label: 'Core Projects', value: '02' },
    { label: 'Certifications', value: '04' },
    { label: 'Internship Track', value: 'Full-Stack' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Technical Skills',
    subtitle: 'Languages, platforms & data storage',
    items: [
      { label: 'Java', detail: 'Object-oriented programming & core application logic' },
      { label: 'Python', detail: 'Scripting, problem solving & backend utilities' },
      { label: 'Frontend Development', detail: 'Responsive interfaces, layouts & interactive views' },
      { label: 'Android Development', detail: 'Mobile application components & user flows' },
      { label: 'Database Management', detail: 'PostgreSQL schema design, storage & retrieval' },
    ],
  },
  {
    name: 'Soft Skills & Daily Practice',
    subtitle: 'Collaboration & continuous learning',
    items: [
      { label: 'Active Listener', detail: 'Attentive requirement gathering & clear feedback loops' },
      { label: 'Team Coordination', detail: 'Collaborative task alignment across group builds' },
      { label: 'Continuous Learning', detail: 'Exploring new technologies on LinkedIn daily' },
    ],
  },
];

export const INTERNSHIPS: InternshipEntry[] = [
  {
    company: 'MediaWave Technology',
    role: 'Intern',
    course: 'Full-Stack Development',
    summary:
      'Completed industry-oriented training and practical coursework in end-to-end full-stack web application development.',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: '2024 – 2028',
    institution: 'V.S.B Engineering College, Karur',
    degree: 'B.E. Computer Science and Engineering (BE.CSE)',
    scoreLabel: 'CGPA',
    scoreValue: '8.26',
  },
  {
    period: '2023 – 2024',
    institution: 'Navarasam Matric Hr.Sec. School, Erode',
    degree: 'HSC (Higher Secondary Certificate)',
    scoreLabel: 'Percentage',
    scoreValue: '82.6 %',
  },
  {
    period: '2021 – 2022',
    institution: 'Navarasam Matric Hr.Sec. School, Erode',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    scoreLabel: 'Percentage',
    scoreValue: '79.88 %',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'blood-bank-management',
    index: '01',
    title: 'Blood-bank Management System',
    tagline: 'Structured blood inventory storage and instant availability retrieval powered by PostgreSQL.',
    category: 'Database Systems',
    focusArea: 'PostgreSQL · Record Retrieval',
    summary:
      'Uses a PostgreSQL relational database to store available blood group details accurately and retrieve up-to-date inventory records whenever a user queries the system.',
    problem:
      'Tracking available blood units manually makes it slow and error-prone to check stock levels during urgent requests.',
    solution:
      'Designed a PostgreSQL-backed storage layer that keeps blood availability records structured so users can query and retrieve exact details on demand.',
    architecture: [
      'PostgreSQL database tables storing blood availability details',
      'Structured query flow for retrieving stock details on user request',
      'Consistent record updates to keep availability information accurate',
    ],
    stack: ['PostgreSQL', 'Database Management', 'SQL'],
    githubUrl: 'https://github.com/dharani92',
  },
  {
    id: 'e-voting-system',
    index: '02',
    title: 'E - Voting System',
    tagline: 'Authenticated electronic voting system backed by blockchain security.',
    category: 'Security & Blockchain',
    focusArea: 'Authentication · Blockchain Integrity',
    summary:
      'Stores user votes securely by pairing user authentication for voter verification with blockchain technology to protect vote integrity.',
    problem:
      'Digital voting workflows require strict voter verification and tamper-resistant storage so votes cannot be altered or duplicated.',
    solution:
      'Implemented user authentication prior to voting and connected blockchain technology to record and secure submitted votes.',
    architecture: [
      'User authentication gate validating voter identity before casting a ballot',
      'Secure vote storage pipeline preventing unauthorized modification',
      'Blockchain integration anchoring voting records for tamper-evident security',
    ],
    stack: ['Authentication', 'Blockchain', 'Database Management'],
    githubUrl: 'https://github.com/dharani92',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'district-level-match',
    index: '01',
    title: 'District Level Match Certificate Winner',
    badge: 'District Level',
    category: 'Sports & Co-Curricular',
    organization: 'District Level Competition',
    period: 'Co-Curricular',
    description:
      'Won a certificate in a district-level match, demonstrating teamwork, discipline, and competitive coordination.',
    highlights: [
      'Awarded official certificate at district-level match',
      'Applied strong team coordination under competitive pressure',
    ],
  },
  {
    id: 'college-cgpa',
    index: '02',
    title: 'Consistent Academic Standing (CGPA 8.26)',
    badge: 'CGPA 8.26',
    category: 'Academic',
    organization: 'V.S.B Engineering College, Karur',
    period: '2024 – 2028',
    description:
      'Maintained a strong CGPA of 8.26 in B.E. Computer Science and Engineering following consistent scores in HSC (82.6%) and SSLC (79.88%).',
    highlights: [
      '8.26 CGPA in BE.CSE at V.S.B Engineering College, Karur',
      '82.6% in HSC & 79.88% in SSLC at Navarasam Matric Hr.Sec. School, Erode',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-nptel',
    index: '01',
    title: 'NPTEL Certification',
    issuer: 'NPTEL',
    domain: 'Academic & Core',
    status: 'Completed',
    skills: ['Core Engineering', 'Technical Assessment'],
    description:
      'Completed NPTEL coursework and certification strengthening core computer science and engineering fundamentals.',
  },
  {
    id: 'cert-java',
    index: '02',
    title: 'Java Certification',
    issuer: 'Java Programming Track',
    domain: 'Programming',
    status: 'Completed',
    skills: ['Java', 'Object-Oriented Programming'],
    description:
      'Certified in Java programming covering object-oriented principles, core syntax, and structured application development.',
  },
  {
    id: 'cert-python',
    index: '03',
    title: 'Python Certification',
    issuer: 'Python Programming Track',
    domain: 'Programming',
    status: 'Completed',
    skills: ['Python', 'Problem Solving'],
    description:
      'Certified in Python programming covering data structures, scripting fundamentals, and clean algorithmic logic.',
  },
  {
    id: 'cert-excel',
    index: '04',
    title: 'Microsoft Excel Certification',
    issuer: 'Microsoft Excel',
    domain: 'Productivity',
    status: 'Completed',
    skills: ['Microsoft Excel', 'Data Organization', 'Analysis'],
    description:
      'Certified in Microsoft Excel for structured data management, formulas, tabulation, and analytical reporting.',
  },
];
