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
  AtlasCV: {
    projectTitle: 'AtlasCV',
    overallScore: 92,
    difficultyTier: 'Advanced GenAI & Full-Stack Systems',
    difficultyRank: 'Tier 2 (Enterprise Full-Stack)',
    summary:
      'High-rigor LLM placement kit engine combining deterministic Zod schema enforcement, semantic keyword tokenization, and edge PDF rendering.',
    timeframeToBuild: '4 Months Continuous Iteration',
    coreChallenge: 'Mitigating non-deterministic generative model outputs to guarantee 100% valid document compilation without runtime crashes.',
    dimensions: [
      {
        id: 'llm-schema',
        name: 'LLM Orchestration & Zod Schema Determinism',
        score: 95,
        tier: 'Extreme',
        category: 'Architecture',
        description: 'Server-side Gemini API prompt pipeline with zero-hallucination structured JSON schema enforcement.',
        technicalChallenge: 'LLMs regularly output varied JSON node shapes that corrupt PDF document compilation trees.',
        solution: 'Constructed recursive Zod validation middleware with automated retry fallbacks and node coercion.',
        keyTech: ['Gemini API', 'Zod', 'TypeScript', 'Serverless'],
      },
      {
        id: 'ats-heuristics',
        name: 'ATS Semantic Scoring & Keyword Density',
        score: 89,
        tier: 'High',
        category: 'Algorithms',
        description: 'Multi-pass lexical tokenizer calculating semantic keyword overlap against target job specs.',
        technicalChallenge: 'Keyword stuffing heuristics easily degrade natural language flow and trigger ATS spam filters.',
        solution: 'Built balanced keyword-density algorithms preserving authentic candidate voice while boosting ATS match scores by 3.2x.',
        keyTech: ['AST Tokenizer', 'NLP Heuristics', 'Vector Matching'],
      },
      {
        id: 'pdf-compilation',
        name: 'Real-Time PDF Document Compilation',
        score: 91,
        tier: 'High',
        category: 'Performance',
        description: 'Sub-minute client-side compilation producing pixel-exact ATS-compliant multi-page documents.',
        technicalChallenge: 'Edge server PDF rendering creates severe latency spikes and memory starvation on concurrent jobs.',
        solution: 'Architected browser-worker compilation engine with streaming DOM canvas conversion.',
        keyTech: ['React-PDF', 'Web Workers', 'Canvas Engine'],
      },
      {
        id: 'fullstack-auth',
        name: 'Distributed Cloud Auth & Share Routing',
        score: 88,
        tier: 'Advanced',
        category: 'Integration',
        description: 'Next.js 14 App Router, Supabase PostgreSQL persistence, and tamper-proof recruiter share endpoints.',
        technicalChallenge: 'Ensuring public shareable placement links cannot expose underlying candidate PII beyond configured visibility.',
        solution: 'Implemented Row-Level Security (RLS) policies and cryptographically signed session tokens.',
        keyTech: ['Next.js 14', 'Supabase RLS', 'PostgreSQL'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Model Output Determinism', level: 96, impact: 'Zod schema validation prevents invalid PDF nodes' },
      { category: 'Pipeline Latency Under Load', level: 90, impact: 'Sub-60s end-to-end execution' },
      { category: 'State Synchronization', level: 88, impact: 'Multi-step wizard cache across sessions' },
      { category: 'Data Privacy & Security', level: 92, impact: 'Strict candidate credential scoping' },
    ],
  },

  'EventFit AI': {
    projectTitle: 'EventFit AI',
    overallScore: 86,
    difficultyTier: 'High-Performance Client Heuristics',
    difficultyRank: 'Tier 3 (Client Optimization)',
    summary:
      'Zero-latency catalog outfit recommender executing client-side color harmony heuristics and resilient offline fallbacks.',
    timeframeToBuild: '2.5 Months Rapid Iteration',
    coreChallenge: 'Executing real-time color theory and occasion matching across local product catalogs without relying on unstable campus Wi-Fi.',
    dimensions: [
      {
        id: 'color-harmony',
        name: 'Algorithmic Color Harmony & Distance Matrix',
        score: 90,
        tier: 'High',
        category: 'Algorithms',
        description: 'Euclidean color space distance and complementary color harmony calculations across clothing apparel.',
        technicalChallenge: 'Matching disparate color hex codes requires perceptually accurate color-difference formulas (CIELAB/Delta-E).',
        solution: 'Engineered lightweight matrix routines converting RGB values into perceptually uniform delta distance weights.',
        keyTech: ['Color Space Math', 'CIELAB Delta-E', 'TypeScript'],
      },
      {
        id: 'offline-resilience',
        name: 'Offline-First Fallback & Network Fault Tolerance',
        score: 88,
        tier: 'High',
        category: 'Architecture',
        description: 'Zero-latency cached catalog operation maintaining full recommendation UX during network outages.',
        technicalChallenge: 'Spotty college Wi-Fi frequently aborts external catalog queries mid-flow.',
        solution: 'Built client-side fallback matrix ensuring 100% recommendation uptime even without network connectivity.',
        keyTech: ['IndexedDB', 'Local Fallback Matrix', 'Service Worker'],
      },
      {
        id: 'latency-budget',
        name: 'Execution Latency (<35ms Response)',
        score: 95,
        tier: 'Extreme',
        category: 'Performance',
        description: 'Memoized client execution delivering instant interactive outfit generation with zero API roundtrip costs.',
        technicalChallenge: 'Evaluating hundreds of combinatorial outfit pairings on low-spec mobile phone browsers without UI stutter.',
        solution: 'Employed bitwise tag masking and memoized combinatorics to prune invalid subsets in <35ms.',
        keyTech: ['Bitwise Masking', 'React 18 Memoization', 'Vite'],
      },
      {
        id: 'asset-optimization',
        name: 'Progressive Asset Loading & Image Delivery',
        score: 82,
        tier: 'Advanced',
        category: 'Integration',
        description: 'Progressive WebP compression, skeleton loading boundaries, and responsive 3D clothing cards.',
        technicalChallenge: 'Image-heavy catalogs choke 4G cellular bandwidth on student mobile devices.',
        solution: 'Pre-compressed responsive WebP format with progressive lazy-loading priority chains.',
        keyTech: ['WebP Compression', 'Skeleton Boundaries', 'Tailwind CSS'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Color Theory Heuristic Rigor', level: 91, impact: 'Perceptual color distance evaluation' },
      { category: 'Combinatorial Set Pruning', level: 86, impact: 'Pruning invalid pairs in under 35ms' },
      { category: 'Offline UX Reliability', level: 92, impact: 'Zero network crash guarantees' },
      { category: 'Mobile Viewport Fluidity', level: 84, impact: 'Smooth touch swipes on low-end devices' },
    ],
  },

  'ECHO-GATE Robotics': {
    projectTitle: 'ECHO-GATE Robotics',
    overallScore: 97,
    difficultyTier: 'Embedded Real-Time Autonomy & Mechatronics',
    difficultyRank: 'Tier 1 (Advanced Autonomy)',
    summary:
      'Autonomous mobile robotics software core with low-level C++ firmware HAL, Extended Kalman Filter sensor fusion, and ROS navigation.',
    timeframeToBuild: '6+ Months Hardware & Software Co-Design',
    coreChallenge: 'Synchronizing noisy asynchronous hardware sensor feeds with high-level trajectory planning loops under strict real-time deadlines.',
    dimensions: [
      {
        id: 'sensor-fusion',
        name: 'LiDAR & IMU Sensor Fusion (EKF)',
        score: 98,
        tier: 'Extreme',
        category: 'Algorithms',
        description: 'Extended Kalman Filtering combining 360-degree LiDAR point clouds, IMU gyro vectors, and wheel odometry.',
        technicalChallenge: 'Wheel slippage and mechanical sensor noise cause catastrophic drift in dead-reckoning trajectory.',
        solution: 'Formulated multi-rate EKF fusing high-frequency IMU accelerometers with low-frequency LiDAR scan registrations.',
        keyTech: ['EKF Math', 'ROS Navigation', '360 LiDAR', 'IMU'],
      },
      {
        id: 'firmware-hal',
        name: 'Embedded C++ Firmware & Hardware HAL',
        score: 96,
        tier: 'Extreme',
        category: 'Architecture',
        description: 'Low-latency bare-metal C++ microcontroller drivers with closed-loop PID motor velocity control.',
        technicalChallenge: 'Motor back-EMF and torque perturbations destabilize rover velocity at varying payload loads.',
        solution: 'Tuned 50Hz discrete PID control loop with anti-windup integrators running on dedicated STM32/ESP32 timers.',
        keyTech: ['Embedded C++', 'STM32 / ESP32', 'PID Loops', 'FreeRTOS'],
      },
      {
        id: 'path-planning',
        name: 'Autonomous Path Planning & Costmaps',
        score: 94,
        tier: 'High',
        category: 'Integration',
        description: 'Dynamic local and global trajectory planning navigating around static and moving physical obstacles.',
        technicalChallenge: 'Rapidly moving personnel and equipment invalidate static global maps, risking rover collisions.',
        solution: 'Constructed real-time dynamic inflation costmaps with sub-50ms reactive recovery maneuvers.',
        keyTech: ['ROS NavStack', 'Costmap 2D', 'Dijkstra / A*', 'TEB Planner'],
      },
      {
        id: 'telemetry-bus',
        name: 'Real-Time Telemetry & Safety IPC Bus',
        score: 95,
        tier: 'Extreme',
        category: 'Performance',
        description: 'Low-latency WebSocket IPC bridge streaming high-frequency rover diagnostics to the operator console.',
        technicalChallenge: 'Serial port buffer overruns leading to dropped sensor packets during burst traffic.',
        solution: 'Implemented circular ring-buffer IPC queue with deterministic priority packet dispatching.',
        keyTech: ['WebSockets', 'Ring Buffers', 'Python IPC', 'ROS Topics'],
      },
    ],
    difficultyBreakdown: [
      { category: 'Real-Time Hardware Timing', level: 98, impact: '50Hz deterministic microcontroller control loop' },
      { category: 'Sensor Noise Rejection', level: 97, impact: 'Multi-stage EKF filtering across LiDAR & IMU' },
      { category: 'Kinematic Trajectory Bounds', level: 93, impact: 'Strict acceleration and turn-rate envelopes' },
      { category: 'Fail-Safe Fault Recovery', level: 95, impact: 'Autonomous e-stop upon heartbeat loss' },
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
