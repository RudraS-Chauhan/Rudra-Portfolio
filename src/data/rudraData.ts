import bentoAtlasImg from '../assets/images/bento_atlascv_editorial_1794665762651.jpg';
import bentoEchogateImg from '../assets/images/bento_echogate_robotics_1794665764589.jpg';
import bentoEventfitImg from '../assets/images/bento_eventfit_editorial_1794665763288.jpg';
import bentoForeflexImg from '../assets/images/bento_foreflex_origami_1794665763431.jpg';

export interface BentoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  span: 'wide' | 'narrow';
  image: string;
  fallbackImage: string;
  summary: string;
  metrics: string[];
  stack: string;
  status: string;
  link?: string;
  repoUrl?: string;
  highlights: string[];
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

export const RUDRA_PROFILE = {
  monogram: 'RC',
  name: 'Rudra Singh Chauhan',
  shortName: 'Rudra',
  eyebrow: "COLLECTION '26",
  location: 'New Delhi',
  fullLocation: 'Greater Delhi Area, India',
  roles: ['Builder', 'Fullstack', 'Founder', 'Scholar'],
  description:
    'Architecting production AI systems, computer vision robotics, and resilient web platforms by focusing on the engineering nuances that bring systems to life.',
  email: 'chauhanrudrasingh2007@gmail.com',
  altEmail: 'rudra.dev.builds@gmail.com',
  phone: '+91 7084150015',
  availability: 'Available for projects',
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
      name: 'Instagram',
      url: 'https://instagram.com/ctrlhuman.io',
      handle: '@ctrlhuman.io',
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
    id: 'atlascv',
    number: '01',
    title: 'AtlasCV',
    category: 'AI Placement Kit Engine',
    year: '2026',
    span: 'wide',
    image: bentoAtlasImg,
    fallbackImage: '/atlascv-1.png',
    summary:
      'Full-stack AI career assistant generating ATS-ready resumes, cover letters, and LinkedIn profiles in under 60 seconds with 94% resume parsing accuracy.',
    metrics: ['94% Parsing Accuracy', '< 60s Kit Generation', '6-Person Agile Team'],
    stack: 'Next.js 14 · Gemini API · TypeScript · Zod · Supabase',
    status: 'Private Beta',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Enforced zero-hallucination JSON outputs using recursive Zod schema validation middleware.',
      'Reduced team delivery lag by 87% across a 6-member cross-functional team using 2-week Agile sprints.',
      'Compiled multi-page ATS-compliant PDF documents in browser workers to avoid edge latency spikes.',
    ],
  },
  {
    id: 'echogate',
    number: '02',
    title: 'ECHO-GATE Robotics',
    category: 'Computer Vision & Firmware',
    year: '2026',
    span: 'narrow',
    image: bentoEchogateImg,
    fallbackImage: '/images/projects/echogate-main.svg',
    summary:
      'Real-time assistive sign-language translation hardware and autonomous ROS control core achieving 92% recognition accuracy at 30+ FPS.',
    metrics: ['92% Recognition', '30+ FPS Pipeline', '550ms Latency', 'IPR Patent Filed'],
    stack: 'OpenCV · MediaPipe · C++ · ROS · Arduino / I2C',
    status: 'Institutional Patent Filing',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Led a 5-member robotics team through hardware-software co-design and autonomous control loops.',
      'Combined Extended Kalman Filtering (EKF) with embedded C++ firmware HAL and I2C telemetry displays.',
      'Selected for institutional patent filing through the university IPR cell.',
    ],
  },
  {
    id: 'eventfit',
    number: '03',
    title: 'EventFit AI',
    category: 'Catalog Recommender Matrix',
    year: '2026',
    span: 'narrow',
    image: bentoEventfitImg,
    fallbackImage: '/images/projects/eventfit-main.svg',
    summary:
      'Zero-latency outfit recommendation web app operating offline-first with perceptual CIELAB color harmony math and resilient local fallback logic.',
    metrics: ['< 35ms Match Speed', '480+ Sessions', '100% Offline Safe'],
    stack: 'React 18 · TypeScript · Vite · Tailwind CSS · Netlify',
    status: 'Live Production',
    link: 'https://eventfitai.netlify.app/',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Engineered perceptual CIELAB Delta-E color harmony heuristics operating in under 35ms client-side.',
      'Built resilient fallback inventory matching so students get instant recommendations even on weak campus Wi-Fi.',
      'Deployed continuous delivery pipeline on Netlify Edge CDN.',
    ],
  },
  {
    id: 'foreflex',
    number: '04',
    title: 'FOREFLEX & Origami CAD',
    category: 'Mechatronics & Physical Design',
    year: '2025',
    span: 'wide',
    image: bentoForeflexImg,
    fallbackImage: '/foreflex-amtu.jpg',
    summary:
      'Bionic forearm actuator research (FOREFLEX-AMTU) paired with Fold_Fantasia—a bootstrapped D2C venture delivering 50+ precision 3D mathematical origami systems.',
    metrics: ['50+ Custom Creations', 'SolidWorks 3D CAD', 'D2C Hardware'],
    stack: 'SolidWorks 3D CAD · Mechanical Actuators · Mathematical Origami',
    status: 'Completed Operation',
    repoUrl: 'https://github.com/RudraS-Chauhan',
    highlights: [
      'Modeled bionic actuator assemblies and kinematic linkages in SolidWorks 3D CAD.',
      'Bootstrapped Fold_Fantasia from June 2024 to November 2025, fulfilling 50+ custom geometric creations.',
      'Applied structural folding mathematics directly to lightweight robotics joint geometry.',
    ],
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'zod-gemini-schemas',
    title: 'Zero-Hallucination JSON Schemas in Gemini Placement Pipelines',
    category: 'AI Architecture',
    readTime: '5 min read',
    date: 'Mar 2026',
    image: bentoAtlasImg,
    excerpt:
      'How strict Zod middleware and retry coercion eliminated PDF rendering failures in AtlasCV at 94% parsing accuracy.',
    tags: ['Gemini API', 'Zod', 'Next.js 14'],
    content: [
      'When building AtlasCV to synthesize complete placement kits—ATS resumes, cover letters, and LinkedIn bios—in under 60 seconds, the primary failure mode was never prose quality. It was structural drift in nested JSON responses.',
      'Even well-prompted generative models occasionally omit nested array keys or return stringified dates instead of typed experience nodes. When a PDF layout compiler receives malformed nodes, the entire preview crashes.',
      'To reach 94% deterministic parsing and compilation reliability, I built a two-stage Zod validation layer between the server-side Gemini endpoint and our client React-PDF worker. Incoming documents are tokenized first, passed through strict schema constraints, and coerced through fallback defaults before hitting the renderer.',
    ],
  },
  {
    id: 'echogate-cv-pipeline',
    title: 'Real-Time Sign Language Translation at 30+ FPS with OpenCV',
    category: 'Computer Vision',
    readTime: '6 min read',
    date: 'Feb 2026',
    image: bentoEchogateImg,
    excerpt:
      'Engineering ECHO-GATE Robotics for 92% gesture recognition accuracy and 550ms localized hardware latency.',
    tags: ['OpenCV', 'MediaPipe', 'Embedded C++'],
    content: [
      'Assistive robotics fails the moment latency crosses the conversational threshold. For ECHO-GATE Robotics, our 5-person engineering team targeted sub-600ms end-to-end translation from camera capture to I2C OLED display output.',
      'Using MediaPipe hand landmark extraction on top of an optimized OpenCV capture thread, we stabilized inference above 30 FPS while smoothing skeletal jitter with lightweight temporal windows.',
      'The resulting system achieved 92% recognition accuracy at 550ms localized latency and was selected by our university IPR cell for institutional patent filing.',
    ],
  },
  {
    id: 'eventfit-color-matrix',
    title: 'Offline-First Color Harmony Matrices Under 35 Milliseconds',
    category: 'Frontend Systems',
    readTime: '4 min read',
    date: 'Jan 2026',
    image: bentoEventfitImg,
    excerpt:
      'Why EventFit AI computes CIELAB color distance locally in the browser instead of waiting on cloud inference.',
    tags: ['TypeScript', 'Color Theory', 'Offline UX'],
    content: [
      'Indian college campuses rarely have reliable Wi-Fi inside hostels or auditoriums. An outfit recommender that spins on a cloud API for three seconds feels broken before a student even gets dressed.',
      'Instead of offloading every recommendation request to a remote endpoint, EventFit AI compiles its occasion rules and CIELAB perceptual color harmony matrix directly into a memoized TypeScript graph.',
      'Bitwise tag pruning reduces hundreds of garment combinations to ranked outfits in under 35ms—delivering instant interactive swaps even in airplane mode.',
    ],
  },
  {
    id: 'gsa-5000-students',
    title: 'Facilitating AI & Cloud Workshops for 5,000+ Students',
    category: 'Leadership',
    readTime: '3 min read',
    date: 'Dec 2025',
    image: bentoForeflexImg,
    excerpt:
      'Lessons from serving as Google Student Ambassador and mentoring high school developers in Java & OOP.',
    tags: ['Google Student Ambassador', 'Mentorship', 'Java OOP'],
    content: [
      'Between August 2025 and January 2026 as a Google Student Ambassador, I led technical sessions on Cloud, Android, and generative AI workflows reaching over 5,000 students on campus.',
      'Alongside large-scale workshops, teaching Java and Object-Oriented Programming privately to 10+ high school students—raising their assessment scores by 30–40%—taught me that clarity of mental models always beats jargon.',
      'Whether explaining encapsulation through an ATM simulator or walking builders through their first Gemini API route, great engineering begins with clear fundamentals.',
    ],
  },
];

export const EXPLORATIONS_ITEMS: ExplorationItem[] = [
  {
    id: 'exp-1',
    title: 'AtlasCV Schema Matrix',
    discipline: 'AI Placement Engine',
    year: '2026',
    image: '/atlascv-1.png',
    caption: 'Structured resume parsing & ATS alignment interface built for sub-60s generation.',
    rotation: '-rotate-2',
    column: 'left',
  },
  {
    id: 'exp-2',
    title: 'ECHO-GATE Hand Telemetry',
    discipline: 'Computer Vision & Robotics',
    year: '2026',
    image: bentoEchogateImg,
    caption: '30+ FPS gesture landmark pipeline bridging MediaPipe with I2C hardware displays.',
    rotation: 'rotate-2',
    column: 'right',
  },
  {
    id: 'exp-3',
    title: 'FOREFLEX-AMTU Prototype',
    discipline: 'Bionic Actuator CAD',
    year: '2025',
    image: '/foreflex-amtu.jpg',
    caption: 'High-torque bionic actuator assembly modeled for compact prosthetic articulation.',
    rotation: 'rotate-1',
    column: 'left',
  },
  {
    id: 'exp-4',
    title: 'Velocity & Control Systems',
    discipline: 'Real-Time Interface',
    year: '2025',
    image: '/velocity-io.jpg',
    caption: 'Dark-mode telemetry layout focused on low-latency signal inspection.',
    rotation: '-rotate-3',
    column: 'right',
  },
  {
    id: 'exp-5',
    title: 'AtlasCV Document Compiler',
    discipline: 'Web Worker PDF Engine',
    year: '2026',
    image: '/atlascv-2.png',
    caption: 'Client-side PDF layout synthesizer with zero-hallucination typed nodes.',
    rotation: '-rotate-1',
    column: 'left',
  },
  {
    id: 'exp-6',
    title: 'Fold_Fantasia Polyhedra',
    discipline: 'Mathematical Origami',
    year: '2024–2025',
    image: bentoForeflexImg,
    caption: '50+ precision geometric paper structures engineered prior to pivoting full-time into AI/ML.',
    rotation: 'rotate-3',
    column: 'right',
  },
];

export const RUDRA_STATS: StatItem[] = [
  {
    value: '54.9k+',
    label: 'Lines of Code Shipped',
    detail: 'Across AtlasCV (18.5k), EventFit AI (12.4k) & ECHO-GATE Core (24.0k)',
  },
  {
    value: '5,000+',
    label: 'Students Impacted',
    detail: 'Google Student Ambassador workshops & 10+ mentored CS scholars (+35% score lift)',
  },
  {
    value: '94%',
    label: 'AI & Vision Accuracy',
    detail: '94% AtlasCV resume parsing · 92% ECHO-GATE sign translation at 30+ FPS',
  },
];

export const RESUME_DATA = {
  headline: 'AI/ML Engineer | Computer Vision & Robotics | Full-Stack AI Systems',
  summary:
    'AI/ML engineer building production computer vision and LLM-orchestrated systems — shipped a resume-parsing assistant at 94% accuracy using Gemini 3.1, and a real-time sign-language translation system at 92% recognition accuracy using OpenCV and MediaPipe. Leading a 6-person cross-functional team (AtlasCV) and a 5-person robotics team (ECHO-GATE) under 2-week Agile sprints.',
  experience: [
    {
      role: 'Founder & Lead Developer — AtlasCV',
      period: 'Feb 2026 – Present',
      points: [
        'Architected full-stack AI career assistant achieving 94% resume parsing accuracy with Node.js & Gemini.',
        'Reduced team delivery lag by 87% implementing 2-week Agile sprints across 6 members.',
        'Built automated interview-prep pipeline chaining prompt engineering workflows with Next.js.',
      ],
    },
    {
      role: 'Engineering Lead — ECHO-GATE Robotics',
      period: 'Jan 2026 – Present',
      points: [
        'Led 5-member team to deploy real-time assistive sign language translation hardware with 550ms latency & 92% accuracy.',
        'Achieved stable 30+ FPS gesture recognition using OpenCV and MediaPipe. Selected for institutional patent filing.',
      ],
    },
    {
      role: 'Google Student Ambassador — Google',
      period: 'Aug 2025 – Jan 2026',
      points: [
        'Facilitated AI, Cloud, and Android workshops for a student body of 5,000+ across campus.',
      ],
    },
    {
      role: 'Private CS Instructor & Mentor',
      period: 'Mar 2025 – Present',
      points: [
        'Designed Java + OOP curriculum for 10+ high-school students, improving assessment scores by 30–40% with 100% retention.',
      ],
    },
    {
      role: 'Founder — Fold_Fantasia',
      period: 'Jun 2024 – Nov 2025',
      points: [
        'Bootstrapped D2C venture delivering 50+ custom 3D mathematical origami creations before pivoting into AI/ML.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech in Artificial Intelligence',
      institution: 'Galgotias University',
      period: 'Sept 2025 – 2029',
      location: 'Greater Delhi Area, India',
    },
    {
      degree: 'Senior Secondary (Mathematics & Computer Science)',
      institution: 'City Montessori School, Lucknow',
      period: 'Grade 10: 92% · Grade 12: 87%',
      location: 'Lucknow, India',
    },
  ],
  certifications: [
    '5-Day AI Agents Intensive Course — Google',
    'Java Fundamentals & Programming',
    'Tata Cybersecurity Analyst Simulation — Forage',
    'Deloitte Cyber Simulation — Forage',
  ],
  academicJavaProjects: [
    {
      name: 'ATM Simulator',
      stack: 'Java, OOP',
      detail: 'Transaction management system with class-based encapsulation & state management.',
    },
    {
      name: 'Student Management System',
      stack: 'Java, CRUD',
      detail: 'Object-oriented academic records engine streamlining student lookup and updates.',
    },
    {
      name: 'Currency Converter',
      stack: 'Java, REST API',
      detail: 'Real-time exchange rate lookup utility consuming external financial endpoints.',
    },
  ],
};
