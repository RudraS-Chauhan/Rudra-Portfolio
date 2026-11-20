import automotiveImg from '../assets/images/project_automotive_motion_1794665355852.jpg';
import urbanArchImg from '../assets/images/project_urban_architecture_1794665355625.jpg';
import humanPerspectiveImg from '../assets/images/project_human_perspective_1794665355958.jpg';
import brandIdentityImg from '../assets/images/project_brand_identity_1794665357235.jpg';

import kineticTypeImg from '../assets/images/exploration_kinetic_type_1794665357598.jpg';
import glassRefractionImg from '../assets/images/exploration_glass_refraction_1794665358294.jpg';
import brutalistMonolithImg from '../assets/images/exploration_brutalist_monolith_1794665358250.jpg';
import fluidChromeImg from '../assets/images/exploration_fluid_chrome_1794665359409.jpg';
import editorialGridImg from '../assets/images/exploration_editorial_grid_1794665359815.jpg';
import spatialInterfaceImg from '../assets/images/exploration_spatial_interface_1794665359058.jpg';

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  colSpan: '7' | '5';
  aspectClass: string;
  image: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  content: string[];
}

export interface ExplorationItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  image: string;
  rotation: string;
  column: 'left' | 'right';
}

export const HLS_VIDEO_SRC =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: '01',
    slug: 'automotive-motion',
    title: 'Automotive Motion',
    category: 'Interactive Experience & WebGL',
    year: '2026',
    client: 'Veloce Electric Motors',
    colSpan: '7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    image: automotiveImg,
    summary:
      'A real-time aerodynamic showcase and telemetry configurator crafted for an ultra-low-drag electric hypercar launch.',
    deliverables: ['Creative Direction', 'WebGL Shaders', 'Motion Architecture', 'Design System'],
    outcome: 'Increased reservation conversions by 38% during the global Geneva debut week.',
  },
  {
    id: '02',
    slug: 'urban-architecture',
    title: 'Urban Architecture',
    category: 'Editorial Platform',
    year: '2025',
    client: 'Chicago Pavilion Archive',
    colSpan: '5',
    aspectClass: 'aspect-[4/3] md:aspect-[4/3]',
    image: urbanArchImg,
    summary:
      'An interactive monograph documenting brutalist concrete monuments across downtown Chicago with spatial scroll choreography.',
    deliverables: ['Editorial Design', 'React & GSAP', 'Archival Typography', 'Spatial Audio'],
    outcome: 'Featured in Communication Arts Interactive Annual and 45k monthly archival visits.',
  },
  {
    id: '03',
    slug: 'human-perspective',
    title: 'Human Perspective',
    category: 'Documentary Exhibition',
    year: '2025',
    client: 'Lumen Cultural Foundation',
    colSpan: '5',
    aspectClass: 'aspect-[4/3] md:aspect-[4/3]',
    image: humanPerspectiveImg,
    summary:
      'A nocturnal portrait gallery pairing chiaroscuro studio photography with intimate spoken-word timelines and tactile transitions.',
    deliverables: ['Art Direction', 'Fullstack Engineering', 'HLS Video Streaming', 'Accessibility'],
    outcome: '98 Lighthouse performance score with 4m 20s average session depth across 18 countries.',
  },
  {
    id: '04',
    slug: 'brand-identity',
    title: 'Brand Identity',
    category: 'Design System & Print',
    year: '2026',
    client: 'Atelier Laurent',
    colSpan: '7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    image: brandIdentityImg,
    summary:
      'Complete visual identity, tactile print stationery, and composable digital storefront for an independent architectural studio.',
    deliverables: ['Brand Strategy', 'Typography System', 'Print Production', 'Digital Flagship'],
    outcome: 'Unified 14 digital and print touchpoints into one cohesive monochrome identity system.',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j1',
    title: 'The Quiet Nuances of Micro-Interaction Timing',
    excerpt:
      'Why 120ms cubic-bezier curves feel physical while linear transitions always read as synthetic.',
    readTime: '5 min read',
    date: 'Oct 18, 2026',
    image: spatialInterfaceImg,
    content: [
      'Digital interfaces fail most often not in their static composition, but in the invisible milliseconds between states. When a surface responds to intent, its velocity curve communicates mass, friction, and authority.',
      'Across twenty years of building interactive systems, the single highest-leverage refinement has consistently been restraining motion. When everything moves, nothing carries meaning. Reserve elastic deceleration for moments of transition and keep routine hover feedback crisp under 180 milliseconds.',
      'By pairing compositor-only transforms with disciplined opacity fades, interfaces achieve physical presence without sacrificing frame pacing on mobile hardware.',
    ],
  },
  {
    id: 'j2',
    title: 'Designing Dark Surfaces Without Losing Depth',
    excerpt:
      'How subtle luminance steps between 4% and 12% lightness replace heavy drop shadows in nocturnal UI.',
    readTime: '7 min read',
    date: 'Sep 29, 2026',
    image: glassRefractionImg,
    content: [
      'Pure black voids flatten hierarchy unless light is treated as an architectural material. Instead of relying on high-opacity borders or neon glows, nocturnal design relies on calibrated surface steps.',
      'Using HSL tokens anchored at 4% lightness for canvas and 8% for elevated surfaces creates immediate spatial separation. A 1px hairline stroke at 12% lightness catches just enough ambient edge to define boundaries without visual noise.',
      'Paired with restrained ice-blue accents reserved strictly for interactive state transitions, dark interfaces remain calm, readable, and timeless.',
    ],
  },
  {
    id: 'j3',
    title: 'Pairing Editorial Serif Italic with Neo-Grotesk Sans',
    excerpt:
      'Balancing expressive typographic contrast between Instrument Serif and disciplined Inter body copy.',
    readTime: '4 min read',
    date: 'Aug 14, 2026',
    image: editorialGridImg,
    content: [
      'Typography is the architecture of voice. When geometric sans-serif handles structure, navigation, and metadata, introducing an italic serif accent creates an immediate emotional counterpoint.',
      'In Collection 26, Instrument Serif italic anchors headlines and pivotal descriptors, while Inter maintains crisp geometric rhythm across dense technical prose and tabular metrics.',
      'The discipline lies in restraint: let the serif speak at display scale with tight negative tracking, and allow generous whitespace to frame every line.',
    ],
  },
  {
    id: 'j4',
    title: 'Scroll Choreography with GSAP & Framer Motion',
    excerpt:
      'Orchestrating pinned galleries and scrubbed parallax columns while preserving 60fps browser compositing.',
    readTime: '6 min read',
    date: 'Jul 03, 2026',
    image: kineticTypeImg,
    content: [
      'Scroll-driven storytelling works best when the viewport feels like a physical camera dolly rather than a hijacked scrollbar. Combining GSAP ScrollTrigger for continuous scrub math with Framer Motion for declarative state transitions gives the best of both worlds.',
      'Pinning a quiet typographic anchor in the center while dual masonry columns drift past at opposing speeds creates spatial parallax without disorienting the reader.',
      'Always clean up ScrollTrigger instances on unmount and respect user motion preferences so the experience remains effortless on every screen.',
    ],
  },
];

export const EXPLORATION_ITEMS: ExplorationItem[] = [
  {
    id: 'e1',
    title: 'Cryo Kinetic Study',
    medium: 'Generative Poster · 2026',
    year: '2026',
    image: kineticTypeImg,
    rotation: '-rotate-3',
    column: 'left',
  },
  {
    id: 'e2',
    title: 'Optical Ribbed Prism',
    medium: 'Light Refraction · 2026',
    year: '2026',
    image: glassRefractionImg,
    rotation: 'rotate-2',
    column: 'right',
  },
  {
    id: 'e3',
    title: 'Basalt Monolith Array',
    medium: 'Architectural Study · 2025',
    year: '2025',
    image: brutalistMonolithImg,
    rotation: 'rotate-3',
    column: 'left',
  },
  {
    id: 'e4',
    title: 'Liquid Titanium Form',
    medium: '3D Sculpture · 2026',
    year: '2026',
    image: fluidChromeImg,
    rotation: '-rotate-2',
    column: 'right',
  },
  {
    id: 'e5',
    title: 'Swiss Grid Monograph',
    medium: 'Editorial Print · 2025',
    year: '2025',
    image: editorialGridImg,
    rotation: '-rotate-2',
    column: 'left',
  },
  {
    id: 'e6',
    title: 'Spatial Ring Interface',
    medium: 'Industrial Concept · 2026',
    year: '2026',
    image: spatialInterfaceImg,
    rotation: 'rotate-3',
    column: 'right',
  },
];

export const STATS_DATA = [
  {
    value: '20+',
    label: 'Years Experience',
    detail: 'Crafting digital products, brand systems, and interactive architectures.',
  },
  {
    value: '95+',
    label: 'Projects Done',
    detail: 'Delivered from early-stage prototypes to global enterprise launches.',
  },
  {
    value: '200%',
    label: 'Satisfied Clients',
    detail: 'Measured through multi-year creative partnerships and repeat commissions.',
  },
];
