import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Layers,
  Activity,
  Zap,
  Sliders,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { soundEngine } from '../lib/soundEngine';

export interface TechnicalDimension {
  id: string;
  name: string;
  score: number; // 0 - 100
  tier: 'Extreme' | 'High' | 'Advanced' | 'Substantial';
  category: 'Architecture' | 'Algorithms' | 'Performance' | 'Integration';
  description: string;
  technicalChallenge: string;
  solution: string;
  keyTech: string[];
}

export interface ProjectDepthData {
  projectTitle: string;
  overallScore: number;
  difficultyTier: string;
  difficultyRank: 'Tier 1 (Advanced Autonomy)' | 'Tier 2 (Enterprise Full-Stack)' | 'Tier 3 (Client Optimization)';
  summary: string;
  timeframeToBuild: string;
  coreChallenge: string;
  dimensions: TechnicalDimension[];
  difficultyBreakdown: {
    category: string;
    level: number; // 0 - 100
    impact: string;
  }[];
}

export const projectTechnicalProfiles: Record<string, ProjectDepthData> = {
  ShareShelf: {
    projectTitle: 'ShareShelf',
    overallScore: 95,
    difficultyTier: 'Enterprise Java 17 & Transactional Systems',
    difficultyRank: 'Tier 2 (Enterprise Full-Stack)',
    summary:
      'Production campus resource-sharing platform (~4,900 lines across 60 Java files) with 28 servlets, atomic MySQL/TiDB transactions, QR pickup/return handovers, and 210 automated checks.',
    timeframeToBuild: 'Active Team Lead (Review 2 Live)',
    coreChallenge:
      'Preventing double-booking and race conditions during simultaneous student requests while verifying physical handovers without GPS or in-app chat.',
    dimensions: [
      {
        id: 'tx-atomicity',
        name: 'Atomic JDBC Transactions & Row Locking',
        score: 96,
        tier: 'Extreme',
        category: 'Architecture',
        description:
          'Refactored a 680-line monolithic DAO into Dao<T, ID> contracts and RequestTransactionService (426 lines) managing 10 MySQL/TiDB tables.',
        technicalChallenge:
          'Concurrent student borrow requests on the same calculator or lab coat risk race conditions across availability and loan tables.',
        solution:
          'Wrapped multi-table state transitions (AVAILABLE → RESERVED → BORROWED) inside setAutoCommit(false) transactions with SELECT ... FOR UPDATE row locks.',
        keyTech: ['Java 17', 'JDBC', 'TiDB Cloud', 'SELECT FOR UPDATE'],
      },
      {
        id: 'qr-security',
        name: 'QR Handover Tokens, PBKDF2 & Campus Auth',
        score: 94,
        tier: 'Extreme',
        category: 'Integration',
        description:
          'Galgotias email/admission verification paired with salted PBKDF2 passwords, AuthFilter guards, and one-time QR + 6-digit backup codes.',
        technicalChallenge:
          'Proving physical campus handovers and returns securely while preventing brute-force token guessing.',
        solution:
          'Enforced 10-minute expiring handover/return codes with automatic lockout after 5 wrong guesses plus hidden mutual ratings and trust badges.',
        keyTech: ['PBKDF2', 'AuthFilter', 'QR Tokens', '28 Servlets'],
      },
      {
        id: 'verification-suite',
        name: 'JUnit 5 & Automated E2E Test Rigor',
        score: 95,
        tier: 'Extreme',
        category: 'Performance',
        description:
          'Comprehensive verification suite combining 47 JUnit 5 tests (29 unit + 18 DAO integration) with 163 automated HTTP E2E checks.',
        technicalChallenge:
          'Maintaining regression safety across 28 servlets, role boundaries, Wanted board limits, and multi-step request lifecycles.',
        solution:
          'Built repeatable DAO integration tests and full-stack HTTP end-to-end assertions validating Tomcat/Docker deployment stability.',
        keyTech: ['JUnit 5', '163 E2E HTTP', 'Maven WAR', 'Docker'],
      },
      {
        id: 'scheduler-polling',
        name: 'Overdue Daemon & Live /live 5s Polling',
        score: 91,
        tier: 'High',
        category: 'Algorithms',
        description:
          'Background ScheduledExecutorService running every 5 minutes to flag overdue loans alongside JsonUtil 5-second polling and CSV reporting.',
        technicalChallenge:
          'Keeping loan statuses, Wanted board expiries (7-day auto-close), and overdue contact reveals accurate without external cron services.',
        solution:
          'Registered AppLifecycleListener daemon threads inside Tomcat 9 alongside lightweight JSON endpoints and logged overdue contact reveals.',
        keyTech: ['ScheduledExecutorService', 'Tomcat 9', 'JSP / JSTL', 'CSV Export'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Transactional Concurrency', level: 96, impact: 'SELECT ... FOR UPDATE locks prevent double-borrowing' },
      { category: 'Auth & Handover Security', level: 94, impact: 'PBKDF2 hashing + 5-attempt locked QR backup codes' },
      { category: 'Test & E2E Coverage', level: 95, impact: '47 JUnit 5 tests + 163 automated HTTP E2E checks' },
      { category: 'Cloud Container Deployment', level: 90, impact: 'Dockerized Tomcat 9 on Render + TiDB Cloud MySQL' },
    ],
  },

  AtlasCV: {
    projectTitle: 'AtlasCV',
    overallScore: 92,
    difficultyTier: 'Advanced GenAI & Full-Stack Systems',
    difficultyRank: 'Tier 2 (Enterprise Full-Stack)',
    summary:
      'Full-stack AI career assistant (atlascv.vercel.app) achieving 94% resume-parsing accuracy across 15 processed resumes with Gemini 3.1, Node.js, and Next.js.',
    timeframeToBuild: 'Feb 2026 – Present (2-Week Agile Sprints)',
    coreChallenge:
      'Maintaining structured parsing consistency across varied resume formats while coordinating design, backend, and AI across a 6-person team.',
    dimensions: [
      {
        id: 'llm-schema',
        name: 'Gemini 3.1 Resume Extraction Pipeline',
        score: 94,
        tier: 'Extreme',
        category: 'Architecture',
        description: 'Node.js backend integrated with Gemini 3.1 achieving 94% structured resume-parsing accuracy across benchmark test resumes.',
        technicalChallenge: 'Unstructured student resumes vary wildly in layout, column nesting, and section naming.',
        solution: 'Engineered prompt chaining and schema validation in Node.js to extract clean experience, skill, and education entities.',
        keyTech: ['Gemini 3.1', 'Node.js', 'TypeScript', 'Prompt Chaining'],
      },
      {
        id: 'interview-prep',
        name: 'Role Matching & Interview Prep Workflow',
        score: 90,
        tier: 'High',
        category: 'Algorithms',
        description: 'Chained prompt workflows transforming parsed resume entities into tailored role suggestions and targeted interview prep.',
        technicalChallenge: 'Generic AI career advice fails to reflect a candidate’s specific project metrics and stack depth.',
        solution: 'Connected parsed structured fields directly into downstream Next.js role-matching and interview prompt stages.',
        keyTech: ['Next.js', 'Structured Prompts', 'Role Heuristics'],
      },
      {
        id: 'sprint-velocity',
        name: '6-Person Agile Delivery Architecture',
        score: 91,
        tier: 'High',
        category: 'Integration',
        description: 'Modular frontend/backend boundaries enabling a 6-person cross-functional team to cut delivery lag by 87%.',
        technicalChallenge: 'Cross-functional handoff friction between UI, Node.js API, and prompt engineering slowed early iterations.',
        solution: 'Standardized 2-week Agile sprints with structured standups, retros, and typed API contracts.',
        keyTech: ['Agile Sprints', 'TypeScript', 'Vercel'],
      },
      {
        id: 'vercel-edge',
        name: 'Production Next.js Deployment',
        score: 88,
        tier: 'Advanced',
        category: 'Performance',
        description: 'Responsive Next.js frontend deployed on Vercel serving fast resume upload, parsing, and career guidance views.',
        technicalChallenge: 'Providing responsive UI feedback while multi-stage Gemini extraction runs server-side.',
        solution: 'Built staged loading states and clean REST API orchestration between Next.js and Node.js handlers.',
        keyTech: ['Next.js', 'Tailwind CSS', 'REST APIs'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Parsing Accuracy', level: 94, impact: '94% extraction accuracy verified on 15 processed resumes' },
      { category: 'Prompt Chaining Rigor', level: 91, impact: 'Direct handoff from parsed JSON into interview prep' },
      { category: 'Team Execution Velocity', level: 92, impact: '87% delivery lag reduction across 6-person team' },
      { category: 'Production Stability', level: 89, impact: 'Live Vercel deployment at atlascv.vercel.app' },
    ],
  },

  'EventFit AI': {
    projectTitle: 'EventFit AI',
    overallScore: 86,
    difficultyTier: 'High-Performance Client Heuristics',
    difficultyRank: 'Tier 3 (Client Optimization)',
    summary:
      'Live campus AI stylist (eventfitai.netlify.app) generating complete outfit combinations from a local catalog with offline-safe fallback logic for Indian college students.',
    timeframeToBuild: '2026 Production Release',
    coreChallenge: 'Executing real-time outfit matching and occasion coordination across local product catalogs even on unreliable campus Wi-Fi.',
    dimensions: [
      {
        id: 'color-harmony',
        name: 'Catalog Matching & Color Harmony Logic',
        score: 90,
        tier: 'High',
        category: 'Algorithms',
        description: 'Deterministic client-side matching across clothing catalog items tailored to campus events and budgets.',
        technicalChallenge: 'Pairing apparel items cleanly without waiting on heavy server-side inference roundtrips.',
        solution: 'Engineered local catalog heuristics pairing tops, bottoms, and occasions directly in TypeScript.',
        keyTech: ['Catalog Heuristics', 'TypeScript', 'React'],
      },
      {
        id: 'offline-resilience',
        name: 'Offline-Safe Fallback Behavior',
        score: 91,
        tier: 'Extreme',
        category: 'Architecture',
        description: 'Resilient local fallback logic ensuring outfit combinations still generate when external requests fail.',
        technicalChallenge: 'Spotty hostel and campus data connections frequently interrupt cloud API calls.',
        solution: 'Built offline-safe fallback execution paths preserving uninterrupted recommendation UX.',
        keyTech: ['Offline-Safe Logic', 'Client State', 'Fallback Matrix'],
      },
      {
        id: 'latency-budget',
        name: 'Sub-35ms Interactive Response',
        score: 92,
        tier: 'Extreme',
        category: 'Performance',
        description: 'Vite-bundled React execution delivering near-instant outfit filtering on student smartphones.',
        technicalChallenge: 'Keeping interactive styling responsive on budget mobile devices.',
        solution: 'Minimized bundle payload and memoized catalog filter evaluations in React + Vite.',
        keyTech: ['React', 'Vite', 'Tailwind CSS'],
      },
      {
        id: 'live-deployment',
        name: 'Netlify Edge Production Delivery',
        score: 84,
        tier: 'Advanced',
        category: 'Integration',
        description: 'Continuous deployment serving live student users at eventfitai.netlify.app.',
        technicalChallenge: 'Shipping fast UI refinements with zero downtime for active users.',
        solution: 'Configured clean Vite production builds hosted on Netlify.',
        keyTech: ['Netlify', 'CI/CD', 'Responsive UI'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Local Catalog Matching', level: 90, impact: 'Complete multi-piece outfit generation' },
      { category: 'Offline-Safe Reliability', level: 92, impact: 'Zero crash dependency on unstable Wi-Fi' },
      { category: 'Execution Speed', level: 91, impact: 'Sub-35ms client catalog evaluation' },
      { category: 'Live User Usability', level: 85, impact: 'Tailored for Indian college campus occasions' },
    ],
  },
};

interface ProjectTechnicalDepthProps {
  projectTitle: string;
  compact?: boolean;
}

export const ProjectTechnicalDepth: React.FC<ProjectTechnicalDepthProps> = ({
  projectTitle,
  compact = false,
}) => {
  const profile = projectTechnicalProfiles[projectTitle] || projectTechnicalProfiles['AtlasCV'];
  const [activeView, setActiveView] = useState<'depth' | 'difficulty'>('depth');
  const [expandedDimensionId, setExpandedDimensionId] = useState<string | null>(null);

  // Gradient styles per metric tier
  const getTierBadgeStyle = (tier: TechnicalDimension['tier']) => {
    switch (tier) {
      case 'Extreme':
        return 'text-[#BE4C00] bg-[#BE4C00]/15 border-[#BE4C00]/30';
      case 'High':
        return 'text-[#B600A8] bg-[#B600A8]/15 border-[#B600A8]/30';
      case 'Advanced':
        return 'text-[#7621B0] bg-[#7621B0]/15 border-[#7621B0]/30';
      default:
        return 'text-[#00E5FF] bg-[#00E5FF]/15 border-[#00E5FF]/30';
    }
  };

  const getBarGradient = (score: number) => {
    if (score >= 95) {
      return 'from-[#BE4C00] via-[#B600A8] to-[#00E5FF]';
    }
    if (score >= 90) {
      return 'from-[#B600A8] via-[#7621B0] to-[#00E5FF]';
    }
    return 'from-[#7621B0] via-[#B600A8] to-[#BE4C00]';
  };

  return (
    <div className="w-full bg-[#101014] border border-white/10 rounded-[22px] sm:rounded-[28px] p-4 sm:p-6 shadow-xl relative overflow-hidden transition-all duration-300">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#B600A8]/10 via-[#7621B0]/5 to-transparent blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#00E5FF] shrink-0">
            <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-[#00E5FF]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#00E5FF] font-bold">
                Data Visualization
              </span>
              <span className="text-white/20 hidden sm:inline">·</span>
              <span className="text-[10px] sm:text-xs font-mono text-[#D7E2EA]/60 uppercase tracking-widest">
                {profile.difficultyRank}
              </span>
            </div>
            <h4 className="text-sm sm:text-base md:text-lg font-black uppercase tracking-tight text-white flex items-center gap-2">
              <span>Technical Depth &amp; Difficulty</span>
            </h4>
          </div>
        </div>

        {/* View Switcher: Technical Dimensions vs Difficulty Breakdown */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-full self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setActiveView('depth');
              soundEngine.playHover();
            }}
            className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeView === 'depth'
                ? 'bg-gradient-to-r from-[#B600A8] to-[#7621B0] text-white shadow-md'
                : 'text-[#D7E2EA]/60 hover:text-white'
            }`}
          >
            Technical Depth
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView('difficulty');
              soundEngine.playHover();
            }}
            className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeView === 'difficulty'
                ? 'bg-gradient-to-r from-[#BE4C00] to-[#B600A8] text-white shadow-md'
                : 'text-[#D7E2EA]/60 hover:text-white'
            }`}
          >
            Difficulty Breakdown
          </button>
        </div>
      </div>

      {/* Composite Metric Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 my-4 relative z-10">
        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] uppercase font-mono text-[#D7E2EA]/50">
            <span>Overall Score</span>
            <Zap className="w-3 h-3 text-[#00E5FF]" />
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl sm:text-2xl font-black font-mono tabular-nums text-white">
              {profile.overallScore}
            </span>
            <span className="text-[10px] text-[#00E5FF] font-mono">/ 100</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] uppercase font-mono text-[#D7E2EA]/50">
            <span>Engineering Tier</span>
            <Cpu className="w-3 h-3 text-[#B600A8]" />
          </div>
          <div className="text-[11px] sm:text-xs font-bold text-[#E699FF] truncate mt-1">
            {profile.difficultyTier}
          </div>
        </div>

        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] uppercase font-mono text-[#D7E2EA]/50">
            <span>Dev Cycle</span>
            <Layers className="w-3 h-3 text-[#7621B0]" />
          </div>
          <div className="text-[11px] sm:text-xs font-bold text-white truncate mt-1">
            {profile.timeframeToBuild}
          </div>
        </div>

        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] uppercase font-mono text-[#D7E2EA]/50">
            <span>Highest Complexity</span>
            <Sliders className="w-3 h-3 text-[#BE4C00]" />
          </div>
          <div className="text-[11px] sm:text-xs font-bold text-[#FF9E66] truncate mt-1">
            {profile.dimensions[0]?.name.split('&')[0] || 'Core Heuristics'}
          </div>
        </div>
      </div>

      {/* VIEW 1: TECHNICAL DEPTH DIMENSIONS */}
      {activeView === 'depth' && (
        <div className="space-y-4 pt-2 relative z-10">
          {profile.dimensions.map((dim, idx) => {
            const isExpanded = expandedDimensionId === dim.id;

            return (
              <div
                key={dim.id}
                className="group bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 rounded-xl p-3 sm:p-3.5 transition-all duration-200"
              >
                {/* Metric Title & Metric Value */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[10px] text-[#00E5FF] font-bold">
                      0{idx + 1}.
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
                      {dim.name}
                    </span>
                    <span
                      className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${getTierBadgeStyle(
                        dim.tier
                      )}`}
                    >
                      {dim.tier}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <span className="text-xs font-mono font-extrabold text-white tabular-nums">
                      {dim.score}%
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedDimensionId(isExpanded ? null : dim.id);
                        soundEngine.playClick();
                      }}
                      className="p-1 rounded-md bg-white/5 hover:bg-white/10 text-[#D7E2EA]/60 hover:text-white transition-colors cursor-pointer"
                      title={isExpanded ? 'Hide architectural details' : 'Inspect challenge & solution'}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transform transition-transform ${
                          isExpanded ? 'rotate-180 text-[#00E5FF]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Animated Horizontal Progress Bar with Lead Indicator */}
                <div className="w-full h-2 bg-black/40 border border-white/5 rounded-full overflow-hidden relative my-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${dim.score}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${getBarGradient(
                      dim.score
                    )} relative shadow-[0_0_12px_rgba(0,229,255,0.4)]`}
                  >
                    {/* Shimmer lead dot */}
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full opacity-80 animate-pulse" />
                  </motion.div>
                </div>

                {/* Subtitle description */}
                <p className="text-[11px] sm:text-xs text-[#D7E2EA]/70 leading-relaxed font-light">
                  {dim.description}
                </p>

                {/* Expandable Engineering Deep Dive (Challenge vs Solution) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="mt-3 pt-3 border-t border-white/10 space-y-2 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-black/40 border border-amber-500/20">
                          <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider text-[10px] mb-1 font-mono">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Engineering Obstacle</span>
                          </div>
                          <p className="text-[#D7E2EA]/80 leading-normal">{dim.technicalChallenge}</p>
                        </div>

                        <div className="p-2.5 rounded-lg bg-black/40 border border-[#00E5FF]/20">
                          <div className="flex items-center gap-1.5 text-[#00E5FF] font-bold uppercase tracking-wider text-[10px] mb-1 font-mono">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Architectural Solution</span>
                          </div>
                          <p className="text-[#D7E2EA]/80 leading-normal">{dim.solution}</p>
                        </div>
                      </div>

                      {/* Key Tech Badges */}
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="text-[10px] font-mono text-[#D7E2EA]/40">Key Tech:</span>
                        {dim.keyTech.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: DIFFICULTY BREAKDOWN & RISK PROFILE */}
      {activeView === 'difficulty' && (
        <div className="space-y-4 pt-2 relative z-10">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-[#D7E2EA]/80 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#BE4C00] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block uppercase tracking-wide text-[11px]">
                Primary Engineering Bottleneck:
              </span>
              <p className="text-[11px] leading-relaxed mt-0.5 text-[#D7E2EA]/70">
                {profile.coreChallenge}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profile.difficultyBreakdown.map((item, idx) => (
              <div
                key={item.category}
                className="bg-white/[0.03] border border-white/5 rounded-xl p-3 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{item.category}</span>
                  <span className="font-mono text-xs font-extrabold text-[#BE4C00] tabular-nums">
                    {item.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#BE4C00] to-[#B600A8]"
                  />
                </div>

                <p className="text-[10px] text-[#D7E2EA]/60 leading-normal">
                  {item.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Insight Tip */}
      <div className="mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] font-mono text-[#D7E2EA]/50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
          <span>Calculated from test coverage, latency targets &amp; fault-tolerance metrics</span>
        </span>
        <span className="text-[#00E5FF]/80">Click chevron to inspect solutions</span>
      </div>
    </div>
  );
};
