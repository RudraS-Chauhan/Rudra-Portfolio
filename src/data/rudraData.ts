import bentoAtlasImg from '../assets/images/bento_atlascv_editorial_1794665762651.jpg';
import bentoEventfitImg from '../assets/images/bento_eventfit_editorial_1794665763288.jpg';
import bentoForeflexImg from '../assets/images/bento_foreflex_origami_1794665763431.jpg';

export interface BentoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  timeline: string;
  role: string;
  span: 'full' | 'half' | 'wide' | 'narrow';
  image: string;
  fallbackImage: string;
  gallery?: { src: string; caption: string }[];
  summary: string;
  metrics: string[];
  stack: string;
  status: string;
  link?: string;
  repoUrl?: string;
  highlights: string[];
  architectureSteps?: {
    layer: string;
    title: string;
    detail: string;
    tech: string;
  }[];
}

export interface JournalEntry {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export interface ExplorationItem {
  id: string;
  title: string;
  discipline: string;
  year: string;
  image: string;
  caption: string;
  rotation: string;
  column: 'left' | 'right';
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: {
    name: string;
    usedIn: string;
    note: string;
  }[];
}

export interface GitHubHighlight {
  name: string;
  tagline: string;
  stack: string;
  repoUrl: string;
  liveUrl?: string;
  proof: string;
  visibility: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  group: 'Cybersecurity & AI' | 'Programming & Marketing';
}

export const RESUME_PDF_PATH = '/assets/aistudio/Rudra_Singh_Chauhan_Resume_fe455b3d.pdf';

export const RUDRA_PROFILE = {
  monogram: 'RC',
  name: 'Rudra Singh Chauhan',
  shortName: 'Rudra',
  eyebrow: "B.Tech '29 · Entering 4th Semester",
  location: 'Lucknow & Greater Noida, India',
  fullLocation: 'Lucknow, Uttar Pradesh / Galgotias University, Greater Noida, India',
  roles: ['Java Backend Developer', 'AI Application Builder', 'Team Lead', 'CS Mentor'],
  description:
    'B.Tech student at Galgotias University building transactional Java backends, AI-integrated web apps, and practical campus software. Open to software, Java backend, and AI internships.',
  email: 'chauhanrudrasingh2007@gmail.com',
  phone: '+91 7084150015',
  availability: 'Open to Tech Internships & Freelance Projects',
  resumePdfUrl: RESUME_PDF_PATH,
  hlsVideoUrl:
    'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/RudraS-Chauhan',
      handle: '@RudraS-Chauhan',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rudrasc-tech/',
      handle: 'rudrasc-tech',
    },
    {
      name: 'Email',
      url: 'mailto:chauhanrudrasingh2007@gmail.com',
      handle: 'chauhanrudrasingh2007@gmail.com',
    },
  ],
};

export const BENTO_PROJECTS: BentoProject[] = [
  {
    id: 'shareshelf',
    number: '01',
    title: 'ShareShelf',
    category: 'Campus Resource Sharing Platform',
    year: '2026',
    timeline: 'Sept 2026 – Nov 2026',
    role: 'Team Leader & Backend Developer (4-member team)',
    span: 'full',
    image: '/images/projects/shareshelf-main.png',
    fallbackImage: bentoForeflexImg,
    gallery: [
      {
        src: '/images/projects/shareshelf-main.png',
        caption: 'ShareShelf landing and live campus listing feed',
      },
      {
        src: '/images/projects/shareshelf-qr.png',
        caption: 'QR-confirmed pickup and return handover flow',
      },
    ],
    summary:
      'A Java web platform for campus students to borrow, exchange, and donate items with QR-confirmed handovers, atomic MySQL transactions, trust badges, a wanted board, and automated overdue handling.',
    metrics: [
      '62 JUnit tests (42 unit · 20 DB)',
      '174 end-to-end checks passing',
      'Pilot: 3 members · 11 listed items',
    ],
    stack: 'Java 17 · Servlets · JSP/JSTL · JDBC · MySQL / TiDB Cloud · Docker · Render',
    status: 'Live Deployment',
    link: 'https://shareshelf-idws.onrender.com',
    repoUrl: 'https://github.com/RudraS-Chauhan/ShareShelf',
    highlights: [
      'Led a 4-member team as team leader and backend developer while teammates handled database schema, documentation, testing, and UI.',
      'Implemented MVC/DAO architecture with JDBC transactions using SELECT ... FOR UPDATE with rollback, PreparedStatements, PBKDF2 password hashing, a custom connection pool, and short-lived impact-counter caching.',
      'Built QR-confirmed handovers and returns, mutual ratings hidden until both sides submit, trust badges, a wanted board, live status updates, notifications, automated overdue flags, and unclaimed-reservation releases.',
      'Validated end-to-end with 62 JUnit 5 tests (42 unit and 20 database integration) and 174 passing end-to-end checks; pilot-tested with 3 active team members and 11 listed items.',
    ],
    architectureSteps: [
      {
        layer: '01',
        title: 'MVC Servlets & Security Filter',
        detail: 'JSP/JSTL views backed by Java Servlets with PreparedStatements, session protection, and PBKDF2 password hashing.',
        tech: 'Java 17 · Servlets · JSP/JSTL',
      },
      {
        layer: '02',
        title: 'Atomic Transaction & DAO Layer',
        detail: 'JDBC transactions using SELECT ... FOR UPDATE with rollback prevent double-booking during concurrent requests, paired with a custom connection pool.',
        tech: 'JDBC · DAO Pattern · Pooling',
      },
      {
        layer: '03',
        title: 'QR Handover, Ratings & Automation',
        detail: 'QR-confirmed pickup/return handovers, mutual blind ratings, trust badges, wanted board, and automated overdue/unclaimed-reservation releases.',
        tech: 'QR Flow · Caching · Notifications',
      },
      {
        layer: '04',
        title: 'Test Suite & Cloud Deployment',
        detail: '62 JUnit tests (42 unit + 20 DB integration) and 174 passing end-to-end checks deployed via Maven + Docker on Tomcat, Render, and TiDB Cloud.',
        tech: 'JUnit 5 · Docker · TiDB Cloud',
      },
    ],
  },
  {
    id: 'atlascv',
    number: '02',
    title: 'AtlasCV',
    category: 'AI Career Assistant',
    year: '2026',
    timeline: 'Feb 2026 – Present',
    role: 'Founder & Lead Developer (6-person team)',
    span: 'half',
    image: '/images/projects/atlascv-feature2.png',
    fallbackImage: bentoAtlasImg,
    gallery: [
      {
        src: '/images/projects/atlascv-feature2.png',
        caption: 'Placement kit generator turning raw notes into ATS resumes, LinkedIn kits, and HR emails',
      },
      {
        src: '/images/projects/atlascv-feature1.png',
        caption: 'AtlasCV authentication flow on atlas-cv.vercel.app',
      },
    ],
    summary:
      'Full-stack AI career assistant that turns unstructured student backgrounds into parsed resumes, tailored role suggestions, ATS-friendly LinkedIn kits, and interview-prep materials.',
    metrics: [
      '6-person cross-functional team',
      '2-week Agile sprints',
      'Live on Vercel',
    ],
    stack: 'Full-Stack Web · AI API Integration · Prompt Engineering · Agile',
    status: 'Live Deployment',
    link: 'https://atlas-cv.vercel.app',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Built and deployed a full-stack AI career assistant that parses resumes, suggests relevant roles, and generates interview-preparation materials.',
      'Designed the placement-kit workflow combining ATS Resume, LinkedIn Kit, and cold-email drafting from a single unstructured student input.',
      'Leading a 6-person cross-functional team across design, backend development, and AI integration using 2-week Agile sprints.',
    ],
    architectureSteps: [
      {
        layer: '01',
        title: 'Unstructured Profile Intake',
        detail: 'Students paste rough notes, experience, target role, company, and optional job description into a single guided workspace.',
        tech: 'Web UI · Form State',
      },
      {
        layer: '02',
        title: 'LLM Parsing & Prompt Workflows',
        detail: 'Structured prompt pipelines extract education, projects, and skills, aligning keywords to the target job description.',
        tech: 'AI API · Prompt Engineering',
      },
      {
        layer: '03',
        title: 'Multi-Asset Placement Kit',
        detail: 'Generates ATS-ready resume points, LinkedIn copy, role suggestions, cold outreach emails, and interview preparation prompts.',
        tech: 'Workflow Automation · Vercel',
      },
    ],
  },
  {
    id: 'eventfit',
    number: '03',
    title: 'EventFit AI',
    category: 'Personalized Outfit Recommender',
    year: '2026',
    timeline: '2026 – Present',
    role: 'Developer & Designer',
    span: 'half',
    image: '/images/projects/eventfit-main.png',
    fallbackImage: bentoEventfitImg,
    gallery: [
      {
        src: '/images/projects/eventfit-main.png',
        caption: 'EventFit AI home screen built for college campus occasions',
      },
      {
        src: '/images/projects/eventfit-feature2.png',
        caption: 'Event context selector covering time of day, formality, vibe, and weather',
      },
      {
        src: '/images/projects/eventfit-feature1.png',
        caption: 'Personalized student profile capturing height, weight, build, and color tone',
      },
    ],
    summary:
      'Live AI-integrated outfit recommendation app built for Indian college students, combining personal attributes (height, weight, build, colour preferences) with event type, timing, and season.',
    metrics: [
      'Context-aware styling',
      'Height, weight & tone inputs',
      'Live on Netlify',
    ],
    stack: 'AI Integration · Web Frontend · Responsive UI · Netlify',
    status: 'Live Deployment',
    link: 'https://eventfitai.netlify.app/',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Developed and deployed an AI-integrated application recommending coordinated outfits from personal attributes such as height, weight, body silhouette, and colour preferences.',
      'Incorporated event type, occasion timing (day class, sunset, night event), formality level, and seasonal context specifically for college events.',
      'Deployed publicly as a mobile-friendly web app on Netlify.',
    ],
    architectureSteps: [
      {
        layer: '01',
        title: 'Personal Fit & Tone Profile',
        detail: 'Captures height, weight, body build silhouette, and complexion accent tone inside a fast mobile-first profile screen.',
        tech: 'Responsive UI · Client State',
      },
      {
        layer: '02',
        title: 'Occasion & Environment Parameters',
        detail: 'Filters recommendations by time of day, formality (casual campus, smart casual, tailored formal), style vibe, and weather.',
        tech: 'Context Engine · Filtering',
      },
      {
        layer: '03',
        title: 'Wardrobe & Flat-Lay Pairing',
        detail: 'Combines tops/kurtas, bottoms, and footwear into cohesive occasion-ready outfit sets deployed live on Netlify.',
        tech: 'AI Integration · Netlify',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend & Java',
    skills: [
      { name: 'Java 17', usedIn: 'ShareShelf · CS Tutoring', note: 'OOP, Servlets, JDBC, multithreading basics, clean layered code' },
      { name: 'Java Servlets & JSP/JSTL', usedIn: 'ShareShelf', note: 'Full MVC web request handling and server-rendered views' },
      { name: 'JDBC & MySQL / TiDB Cloud', usedIn: 'ShareShelf', note: 'PreparedStatements, SELECT ... FOR UPDATE transactions, rollback' },
      { name: 'MVC & DAO Architecture', usedIn: 'ShareShelf', note: 'Clean separation across servlets, services, and data access' },
      { name: 'SQL & DBMS', usedIn: 'ShareShelf · Coursework', note: 'Relational modeling, constraints, indexing, and transaction control' },
      { name: 'Python', usedIn: 'AI & Past Prototypes', note: 'Scripting, automation, and earlier camera/vision prototype work' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Application Dev',
    skills: [
      { name: 'AI API / Model Integration', usedIn: 'AtlasCV · EventFit AI', note: 'Connecting LLM APIs cleanly into deployed web applications' },
      { name: 'Prompt Engineering', usedIn: 'AtlasCV', note: 'Structured prompts for parsing, role matching, and interview prep' },
      { name: 'LLM Workflow Automation', usedIn: 'AtlasCV · Freelance', note: 'Multi-step placement kit and content generation workflows' },
      { name: 'Full-Stack Deployment', usedIn: 'ShareShelf · AtlasCV · EventFit AI', note: 'Shipping live apps across Render, Vercel, and Netlify' },
    ],
  },
  {
    id: 'security',
    label: 'Security & DevTools',
    skills: [
      { name: 'PBKDF2 Password Hashing', usedIn: 'ShareShelf', note: 'Salted cryptographic password storage in Java' },
      { name: 'PreparedStatements & Tx Safety', usedIn: 'ShareShelf', note: 'SQL-injection prevention and atomic state changes' },
      { name: 'JUnit 5 Testing', usedIn: 'ShareShelf', note: '62 tests (42 unit + 20 database integration) + 174 E2E checks' },
      { name: 'Docker & Apache Tomcat', usedIn: 'ShareShelf', note: 'Containerized WAR deployment on Render' },
      { name: 'Git, GitHub & Maven', usedIn: 'All Projects', note: 'Version control, team collaboration, and reproducible Java builds' },
      { name: 'Cybersecurity Simulations', usedIn: 'Forage (Tata & Deloitte)', note: 'Hands-on analyst job simulations in 2025' },
    ],
  },
  {
    id: 'cs',
    label: 'Core CS & Leadership',
    skills: [
      { name: 'Object-Oriented Programming', usedIn: 'ShareShelf · Teaching', note: 'Designed a custom Java/OOP curriculum for 10+ students' },
      { name: 'Data Structures & Algorithms', usedIn: 'Coursework · Problem Solving', note: 'Core B.Tech foundation entering 4th semester' },
      { name: 'Agile Sprint Leadership', usedIn: 'AtlasCV (6) · ShareShelf (4)', note: 'Coordinating design, backend, DB, QA, and docs teams' },
      { name: 'Technical Mentoring', usedIn: 'Private CS Instructor', note: '10+ high-school students · reported 100% retention over 15 months' },
    ],
  },
];

export const GITHUB_HIGHLIGHTS: GitHubHighlight[] = [
  {
    name: 'ShareShelf',
    tagline: 'Campus resource sharing platform with QR handovers, JDBC row locking, trust badges, and 62 JUnit + 174 E2E checks.',
    stack: 'Java 17 · Servlets · JSP/JSTL · MySQL · Docker',
    repoUrl: 'https://github.com/RudraS-Chauhan/ShareShelf',
    liveUrl: 'https://shareshelf-idws.onrender.com',
    proof: '62 JUnit + 174 E2E passing',
    visibility: 'Public repository',
  },
  {
    name: 'AtlasCV',
    tagline: 'Full-stack AI career assistant turning unstructured student notes into resumes, role suggestions, and interview prep.',
    stack: 'Web · AI Integration · Prompt Engineering',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    liveUrl: 'https://atlas-cv.vercel.app',
    proof: '6-person team · 2-week sprints',
    visibility: 'Live deployment',
  },
  {
    name: 'EventFit AI',
    tagline: 'Personalized college outfit recommender driven by user attributes, event type, occasion timing, and season.',
    stack: 'AI Integration · Responsive Web · Netlify',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    liveUrl: 'https://eventfitai.netlify.app/',
    proof: 'Live campus web app',
    visibility: 'Live deployment',
  },
];

export const CREDENTIALS_LIST: CredentialItem[] = [
  {
    title: 'Tata Cybersecurity Analyst Job Simulation',
    issuer: 'Forage',
    date: 'Aug 2025',
    group: 'Cybersecurity & AI',
  },
  {
    title: 'Deloitte Australia Cyber Job Simulation',
    issuer: 'Forage',
    date: 'Jul 2025',
    group: 'Cybersecurity & AI',
  },
  {
    title: 'AI Tools Workshop',
    issuer: 'Be10x',
    date: 'Apr 2025',
    group: 'Cybersecurity & AI',
  },
  {
    title: 'ChatGPT & AI in Microsoft Office',
    issuer: 'Skill Nation',
    date: 'Apr 2025',
    group: 'Cybersecurity & AI',
  },
  {
    title: 'Java Programming',
    issuer: 'CodSoft',
    date: 'Jan 2024',
    group: 'Programming & Marketing',
  },
  {
    title: 'Java Fundamentals',
    issuer: 'Scaler',
    date: 'Completed',
    group: 'Programming & Marketing',
  },
  {
    title: 'Digital Marketing Intern',
    issuer: 'YouVah',
    date: 'Dec 2024',
    group: 'Programming & Marketing',
  },
  {
    title: 'Digital Marketer Professional',
    issuer: 'YouVah',
    date: 'Nov 2024',
    group: 'Programming & Marketing',
  },
];

export const EXPLORATIONS_ITEMS: ExplorationItem[] = [
  {
    id: 'exp-1',
    title: 'AtlasCV Placement Kit Workspace',
    discipline: 'AI Career Assistant · Vercel',
    year: '2026',
    image: '/images/projects/atlascv-feature2.png',
    caption: 'Single-input generator producing ATS Resume, LinkedIn Kit, and cold HR outreach emails.',
    rotation: '-rotate-2',
    column: 'left',
  },
  {
    id: 'exp-2',
    title: 'EventFit AI Home Screen',
    discipline: 'Campus AI Stylist · Netlify',
    year: '2026',
    image: '/images/projects/eventfit-main.png',
    caption: 'Live mobile-friendly styling assistant built for Indian college students.',
    rotation: 'rotate-2',
    column: 'right',
  },
  {
    id: 'exp-3',
    title: 'AtlasCV Authentication Screen',
    discipline: 'atlas-cv.vercel.app',
    year: '2026',
    image: '/images/projects/atlascv-feature1.png',
    caption: 'Clean sign-in experience with email/password and Google authentication options.',
    rotation: 'rotate-1',
    column: 'left',
  },
  {
    id: 'exp-4',
    title: 'EventFit AI Context Selector',
    discipline: 'Occasion · Formality · Weather',
    year: '2026',
    image: '/images/projects/eventfit-feature2.png',
    caption: 'Multi-parameter selector tuning outfit pairing by time of day, formality, vibe, and season.',
    rotation: '-rotate-3',
    column: 'right',
  },
  {
    id: 'exp-5',
    title: 'EventFit AI Fit Profile',
    discipline: 'Height · Weight · Skin Tone',
    year: '2026',
    image: '/images/projects/eventfit-feature1.png',
    caption: 'Personalized student profile inputs guiding outfit suggestions.',
    rotation: '-rotate-1',
    column: 'left',
  },
  {
    id: 'exp-6',
    title: 'ShareShelf Backend Platform',
    discipline: 'Java 17 · Servlets · MySQL',
    year: '2026',
    image: bentoForeflexImg,
    caption: 'Campus resource sharing platform with QR handovers and 62 JUnit + 174 passing E2E checks.',
    rotation: 'rotate-3',
    column: 'right',
  },
];

export const RUDRA_STATS: StatItem[] = [
  {
    value: '62 + 174',
    label: 'Passing Automated Checks',
    detail: 'ShareShelf: 62 JUnit tests (42 unit, 20 DB integration) and 174 passing E2E checks · pilot of 3 members & 11 items',
  },
  {
    value: '3',
    label: 'Live Deployed Systems',
    detail: 'ShareShelf (Render + TiDB), AtlasCV (Vercel), and EventFit AI (Netlify) built and shipped publicly',
  },
  {
    value: '10+',
    label: 'Students Mentored in Java',
    detail: 'Custom Java + OOP curriculum with reported 100% retention and 30–40% assessment-score improvement',
  },
];

// Kept exported empty list only if any legacy import exists
export const JOURNAL_ENTRIES: JournalEntry[] = [];

export const RESUME_DATA = {
  headline: 'Java Developer | AI Application Developer | Cybersecurity Enthusiast',
  summary:
    'B.Tech student at Galgotias University (entering 4th semester) with hands-on experience in Java backend development, AI-integrated applications, and project leadership. Built ShareShelf using Java, Servlets, JSP, JDBC and MySQL (62 JUnit tests and 174 passing E2E checks), and developed AI-powered applications including AtlasCV and EventFit AI. Led cross-functional project teams, tutored 10+ students in Java and computer science, and completed cybersecurity job simulations through Forage. Seeking software development, Java backend, and AI application development internships.',
  experience: [
    {
      role: 'Team Leader & Backend Developer — ShareShelf (3rd-Semester Java Project)',
      period: 'Sept 2026 – Nov 2026',
      points: [
        'Led a 4-member team as team leader and backend developer while teammates handled database, documentation, testing, and UI.',
        'Implemented MVC/DAO architecture, JDBC transactions using SELECT ... FOR UPDATE with rollback, PreparedStatements, PBKDF2 password hashing, a custom connection pool, and short-lived impact-counter caching.',
        'Built QR-confirmed handovers and returns, mutual blind ratings, trust badges, a wanted board, live status updates, notifications, automated overdue flags, and unclaimed-reservation releases.',
        'Validated with 62 JUnit tests (42 unit and 20 database integration) and 174 passing end-to-end checks; pilot-tested with 3 active team members and 11 listed items.',
      ],
    },
    {
      role: 'Founder & Lead Developer — AtlasCV (atlas-cv.vercel.app)',
      period: 'Feb 2026 – Present',
      points: [
        'Developed a full-stack AI career assistant that parses resumes, suggests relevant roles, and generates interview-preparation materials.',
        'Leading a 6-person cross-functional team across design, backend development, and AI integration using 2-week Agile sprints.',
      ],
    },
    {
      role: 'Developer — EventFit AI (eventfitai.netlify.app)',
      period: '2026 – Present',
      points: [
        'Developed and deployed an AI-integrated application recommending outfits from user attributes including height, weight, and colour preferences.',
        'Incorporated event type, occasion timing, and seasonal context focused on Indian college events.',
      ],
    },
    {
      role: 'Private Computer Science Instructor & Mentor — Self-employed (Remote)',
      period: 'Mar 2025 – Present',
      points: [
        'Designed a customised Java and OOP curriculum for 10+ high-school students, with a reported 100% retention rate and 30–40% improvement in assessment scores.',
        'Built automated flashcard systems and learning resources to accelerate recall.',
      ],
    },
    {
      role: 'Freelance Digital Marketer & AI-Driven Designer — Remote',
      period: 'Jul 2020 – Oct 2026',
      points: [
        'Delivered 3 branding projects for independent clients, including logo design and custom thumbnail creation.',
        'Used AI tools including ChatGPT and Microsoft Office AI to support content ideation and creative workflows.',
      ],
    },
    {
      role: 'Google Student Ambassador — Google (Part-time, Remote)',
      period: 'Aug 2025 – Jan 2026',
      points: [
        'Selected as a campus representative to promote Google technologies and developer ecosystems to a student body of over 5,000.',
        'Facilitated workshops covering Cloud Computing, AI, and Android development, encouraging peer collaboration on technical projects.',
      ],
    },
    {
      role: 'Founder & Product Lead — Fold_Fantasia (3D Origami Venture, Concluded)',
      period: 'Jun 2024 – Nov 2025',
      points: [
        'Founded and operated a 3D origami venture, creating 50+ handcrafted models and managing product creation, branding, and marketing.',
        'Reported 250% social-engagement growth within three months before concluding operations to focus on software and AI.',
      ],
    },
    {
      role: 'Project Lead — Echo Gate (1st-Semester Electronics Prototype, Closed)',
      period: '1st Semester (Closed)',
      points: [
        'Led a first-semester electronics project capturing sign-language input via a laptop or Arduino camera processed through an Arduino-based system with LCD and speaker output. Concluded after the semester.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) — Artificial Intelligence',
      institution: 'Galgotias University',
      period: 'Sept 2025 – 2029 (Entering 4th Semester)',
      location: 'Greater Noida, India',
    },
    {
      degree: 'Senior Secondary Education — Mathematics & Computer Science',
      institution: 'City Montessori School, Lucknow',
      period: 'Class XII: 87% · Class X: 92%',
      location: 'Lucknow, India',
    },
  ],
  certifications: CREDENTIALS_LIST.map((c) => `${c.title} — ${c.issuer}${c.date !== 'Completed' ? `, ${c.date}` : ''}`),
  achievements: [
    'Led college projects including ShareShelf (Java-based, third-semester project) and Echo Gate (electronics-based, first-semester project).',
    'Taekwondo Black Belt — World Taekwondo (May 2018); National Lawn Tennis Runner-up; National Spell Bee Finalist.',
    'School Prefect with experience in student leadership and event coordination.',
  ],
  languages: ['English (Native/Bilingual)', 'German (Elementary)'],
  academicJavaProjects: [
    {
      name: 'ShareShelf (3rd-Semester Team Project)',
      stack: 'Java 17 · Servlets · JSP/JSTL · JDBC · MySQL · Docker',
      detail: 'MVC/DAO architecture, SELECT ... FOR UPDATE transactions, QR handovers, 62 JUnit tests and 174 passing E2E checks.',
    },
    {
      name: 'ATM Simulator & Student Management System',
      stack: 'Java · OOP · CRUD',
      detail: 'Encapsulated transaction state management and structured OOP student record CRUD used for tutoring.',
    },
    {
      name: 'Currency Converter',
      stack: 'Java · REST API',
      detail: 'Real-time exchange-rate lookup utility consuming live financial data APIs.',
    },
  ],
};
