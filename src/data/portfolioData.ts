export interface GallerySlide {
  src: string;
  alt: string;
  caption: string;
  urlLabel: string;
  todoFilename: string;
  objectFit?: 'cover' | 'contain';
  viewportBgClass?: string;
}

export interface OtherProject {
  id: string;
  title: string;
  subtitle: string;
  label: string;
  description: string;
  details: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  imageAlt: string;
  urlLabel: string;
  todoFilename: string;
  objectPositionClass?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  meta: string;
  summary: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  note: string;
}

export interface FallbackRepo {
  name: string;
  description: string;
  language: string;
  htmlUrl: string;
  homepage?: string;
  pinned?: boolean;
}

export const RESUME_PDF_URL = '/assets/aistudio/Rudra_Singh_Chauhan_Resume_1798842b.pdf';

export const PROFILE = {
  name: 'Rudra Singh Chauhan',
  headline: 'Software Developer (AI + Java)',
  valueStatement:
    '2nd-year B.Tech CSE (AI & ML) student at Galgotias University (Class of 2029) building transactional Java backend systems and AI-assisted web applications.',
  availability:
    'Seeking a paid software internship (Java backend or AI-tools roles, 20–30 hrs/week, remote or Delhi-NCR).',
  location: 'Greater Noida, Delhi-NCR · Open to Remote',
  email: 'chauhanrudrasingh2007@gmail.com',
  phone: '+91 7084150015',
  githubUsername: 'RudraS-Chauhan',
  githubUrl: 'https://github.com/RudraS-Chauhan',
  linkedinUrl: 'https://www.linkedin.com/in/rudrasc-tech/',
  codolioUsername: 'rudra.chauhan',
  codolioUrl: 'https://codolio.com/profile/rudra.chauhan',
  leetcodeUrl: 'https://leetcode.com/u/Rudra_Singh_Chauhan/',
  leetcodeSolved: 138,
  portfolioUrl: 'https://rudrasc.vercel.app',
  resumePdfUrl: RESUME_PDF_URL,
};

export const SHARESHELF_CASE_STUDY = {
  title: 'ShareShelf',
  subtitle: 'Campus Resource Sharing Platform',
  period: 'Sep–Nov 2026',
  role: 'Team lead and backend developer of a 4-member team',
  liveUrl: 'https://shareshelf-idws.onrender.com',
  repoUrl: 'https://github.com/RudraS-Chauhan/ShareShelf',
  stack: ['Java 17', 'Servlets', 'JSP/JSTL', 'JDBC', 'MySQL', 'TiDB Cloud', 'Maven', 'Docker', 'JUnit 5'],
  problem:
    'Campus students repeatedly buy or lose track of calculators, lab coats, and reference books across informal group chats. ShareShelf provides one structured workflow to list, reserve, hand over, return, and track shared items reliably.',
  architecture:
    'MVC/DAO architecture with JDBC transactions using SELECT ... FOR UPDATE and rollback to prevent double-booking, PreparedStatements across queries, PBKDF2 password hashing, and a custom connection pool.',
  features: [
    'QR-confirmed handovers and returns',
    'Mutual ratings submitted privately until both parties review',
    'Wanted board for requesting needed campus items',
    'Automated overdue flags and unclaimed-reservation releases',
  ],
  testing: {
    junitTotal: 62,
    junitBreakdown: '42 unit, 20 database integration',
    e2eTotal: 174,
    summary: 'Validated with 62 JUnit tests (42 unit, 20 database integration) and 174 end-to-end checks, all passing.',
  },
  gallery: [
    {
      src: '/assets/aistudio/shareshelf-main_a4477914.png',
      alt: 'ShareShelf campus-only login and registration screen for Galgotias University students',
      caption: 'Campus-only login and registration view (@galgotiasuniversity.ac.in).',
      urlLabel: 'shareshelf-idws.onrender.com',
      todoFilename: 'public/assets/aistudio/shareshelf-main_a4477914.png',
    },
    {
      src: '/assets/aistudio/shareshelf-tests_1ee63e6f.png',
      alt: 'ShareShelf dashboard showing incoming requests and personal campus listings table',
      caption: 'Authenticated dashboard with incoming requests and active listings.',
      urlLabel: 'shareshelf-idws.onrender.com/dashboard',
      todoFilename: 'public/assets/aistudio/shareshelf-tests_1ee63e6f.png',
    },
    {
      src: '/assets/aistudio/shareshelf-qr_3bbdd25c.png',
      alt: 'ShareShelf one-time QR handover and return confirmation screen with fallback code',
      caption: 'One-time QR handover and return verification with 6-digit fallback code.',
      urlLabel: 'shareshelf-idws.onrender.com/handover',
      todoFilename: 'public/assets/aistudio/shareshelf-qr_3bbdd25c.png',
      objectFit: 'contain',
      viewportBgClass: 'bg-[#f6f4ef]',
    },
  ] as GallerySlide[],
};

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: 'eventfit-ai',
    title: 'EventFit AI',
    subtitle: 'Outfit Recommendation App',
    label: 'Built with Google AI Studio (AI-assisted)',
    description:
      'Prompted, tested, and deployed an AI-assisted web app recommending outfits for college events using height, weight, colour preferences, event type, timing, and season.',
    details: [
      'Inputs cover height, weight, body silhouette, colour preferences, and occasion parameters.',
      'Designed specifically around campus events and everyday college attire.',
    ],
    stack: ['Google AI Studio', 'Prompt Engineering', 'AI-assisted web app'],
    liveUrl: 'https://event-fit-ai.vercel.app/',
    image: '/images/projects/eventfit-main.png',
    imageAlt: 'EventFit AI home screen for campus outfit recommendations',
    urlLabel: 'event-fit-ai.vercel.app',
    todoFilename: 'public/images/projects/eventfit-main.png',
  },
  {
    id: 'atlascv',
    title: 'AtlasCV',
    subtitle: 'Placement Kit Generator for Engineering Students',
    label: 'Built with Google AI Studio (AI-assisted)',
    description:
      'Prompted, tested, and deployed an AI-assisted web app that turns an engineering student’s projects and notes into a structured placement-ready kit.',
    details: [
      'Accepts free-form project notes alongside optional target role, company, and job description.',
      'Generates resume content, LinkedIn copy, and cold-email drafts in one guided flow.',
    ],
    stack: ['Google AI Studio', 'Prompt Engineering', 'AI-assisted web app'],
    liveUrl: 'https://atlas-cv.vercel.app',
    image: '/images/projects/atlascv-feature2.png',
    imageAlt: 'AtlasCV placement kit generator workspace',
    urlLabel: 'atlas-cv.vercel.app',
    todoFilename: 'public/images/projects/atlascv-feature2.png',
  },
  {
    id: 'echo-gate',
    title: 'Echo Gate',
    subtitle: 'Arduino Sign-Language Translation Prototype',
    label: 'First-semester team project',
    description:
      'Led a first-semester team prototype that captured sign-language input via camera and presented translated output through an Arduino-based system with LCD and speaker.',
    details: [
      'Combined camera input, Arduino processing, LCD output, and speaker playback.',
      'Concluded prototype built during the first semester of B.Tech.',
    ],
    stack: ['Arduino', 'Camera', 'LCD', 'Speaker'],
    image: '/assets/aistudio/echo-gate-main_f051e467.jpg',
    imageAlt: 'Echo Gate Arduino Uno prototype wired with breadboard, LCD screen, and speaker',
    urlLabel: 'hardware prototype · first semester',
    todoFilename: 'public/assets/aistudio/echo-gate-main_f051e467.jpg',
    objectPositionClass: 'object-center',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java 17', 'SQL', 'Python'],
  },
  {
    category: 'Backend & Data',
    items: ['Servlets', 'JSP', 'JDBC', 'MySQL', 'TiDB Cloud', 'MVC / DAO', 'PBKDF2', 'PreparedStatements'],
  },
  {
    category: 'Tooling & Testing',
    items: ['Git', 'Maven', 'Docker', 'JUnit 5', 'Apache Tomcat', 'Render'],
  },
  {
    category: 'AI Workflow',
    items: ['Prompt Engineering', 'AI-assisted development', 'Google AI Studio', 'Workflow Automation'],
  },
];

export const PINNED_GITHUB_REPO: FallbackRepo = {
  name: 'ShareShelf',
  description:
    'Campus resource-sharing platform built in Java 17, Servlets, JSP, JDBC, and MySQL with SELECT ... FOR UPDATE transactions, QR handovers, 62 JUnit tests, and 174 passing end-to-end checks.',
  language: 'Java',
  htmlUrl: 'https://github.com/RudraS-Chauhan/ShareShelf',
  homepage: 'https://shareshelf-idws.onrender.com',
  pinned: true,
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Google Student Ambassador',
    organization: 'Google',
    period: 'Aug 2025 – Jan 2026',
    meta: 'Part-time · Remote',
    summary: [
      'Represented Google technologies to a student body of 5,000+.',
      'Ran workshops on Cloud Computing, AI, and Android development.',
    ],
  },
  {
    role: 'Computer Science Instructor',
    organization: 'Self-employed',
    period: 'Mar 2025 – Present',
    meta: 'Remote · 10+ students',
    summary: [
      'Designed a custom Java and OOP curriculum for 10+ high-school students.',
      'Built flashcard tools to reinforce recall (self-tracked 30–40% rise in assessment scores).',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Tata Cybersecurity Analyst',
    issuer: 'Forage',
    year: '2025',
    note: 'Job simulation',
  },
  {
    title: 'Deloitte Australia Cyber',
    issuer: 'Forage',
    year: '2025',
    note: 'Job simulation',
  },
];
