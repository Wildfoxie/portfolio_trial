
// Extract standard hooks and globals from CDN loaded libraries
const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;
const { createRoot } = ReactDOM;
const StrictMode = React.StrictMode;

const { 
  Sun, Moon, ArrowUpRight, Camera, BookOpen, Globe, Quote, HelpCircle, Mail, CheckCircle, Send, 
  AlertTriangle, Compass, Sparkles, MoveRight, Ship, Shuffle, LayoutGrid, Sliders, Phone, User, 
  ShieldAlert, Wifi, Play, RotateCcw, Map, Server, Layers, Activity, Heart, Trash2, Check, 
  Volume2, Search, PlusCircle, Disc, ArrowLeft, ChevronLeft, ChevronRight, MessageSquare, 
  Layout, Eye, Users, ExternalLink, Leaf
} = LucideReact;

// Framer motion globals
const { motion, AnimatePresence } = Motion;


// ==========================================
// FILE: types.ts
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  category: 'ui' | 'branding' | 'visual' | 'logo' | 'all';
  tags: string[];
  role?: string;
  duration?: string;
  platform?: string;
  tools?: string[];
  mainColor?: string;
}

interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  description: string;
}

interface SkillItem {
  num: string;
  name: string;
  description: string;
}

interface ResearchInsight {
  stat?: string;
  text: string;
  description?: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: string;
}

interface InterestItem {
  icon: string;
  title: string;
  description: string;
}


// ==========================================
// FILE: data.ts
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


const BG_WORDS = [
  { w: 'Design', size: 4.8, weight: 700, opacity: 0.08 },
  { w: 'Craft', size: 3.2, weight: 300, opacity: 0.06 },
  { w: 'Empathy', size: 2.6, weight: 400, opacity: 0.07 },
  { w: 'Iterate', size: 2.0, weight: 300, opacity: 0.05 },
  { w: 'Research', size: 3.8, weight: 600, opacity: 0.07 },
  { w: 'Flow', size: 5.5, weight: 700, opacity: 0.06 },
  { w: 'Purpose', size: 2.8, weight: 400, opacity: 0.06 },
  { w: 'Clarity', size: 3.5, weight: 300, opacity: 0.05 },
  { w: 'Systems', size: 2.2, weight: 300, opacity: 0.05 },
  { w: 'Story', size: 4.2, weight: 700, opacity: 0.06 },
  { w: 'Insight', size: 2.1, weight: 300, opacity: 0.05 },
  { w: 'Impact', size: 3.4, weight: 600, opacity: 0.07 },
  { w: 'Prototype', size: 1.8, weight: 300, opacity: 0.05 },
  { w: 'User', size: 6.2, weight: 700, opacity: 0.06 },
  { w: 'Delight', size: 2.6, weight: 400, opacity: 0.06 },
  { w: 'Explore', size: 1.6, weight: 300, opacity: 0.05 },
  { w: 'Meaning', size: 2.0, weight: 300, opacity: 0.05 },
  { w: 'Identity', size: 3.0, weight: 600, opacity: 0.06 },
  { w: 'Branding', size: 2.4, weight: 400, opacity: 0.05 },
  { w: 'UX', size: 5.0, weight: 700, opacity: 0.05 },
  { w: 'Typography', size: 1.7, weight: 300, opacity: 0.05 },
  { w: 'Color', size: 2.2, weight: 400, opacity: 0.05 },
  { w: 'Grid', size: 3.6, weight: 600, opacity: 0.06 },
  { w: 'Motion', size: 2.5, weight: 300, opacity: 0.05 },
  { w: 'Visual', size: 4.0, weight: 500, opacity: 0.06 },
  { w: 'Feedback', size: 1.8, weight: 300, opacity: 0.05 },
];

const HERO_WORDS = [
  'Empathy', 'Flow', 'Experiment', 'Identity', 'User', 'Research', 
  'Impact', 'Explore', 'Purpose', 'Systems', 'Iterate', 'Craft', 
  'Clarity', 'Prototype', 'Story', 'Insight', 'Delight', 'Meaning',
  'Accessibility', 'Context', 'Visuals', 'Balance', 'Humility', 'Honesty'
];

const PROJECTS: Project[] = [
  {
    id: 'portcall',
    title: 'SeaCall',
    subtitle: 'Low-bandwidth VoIP and messaging for seafarers at sea',
    description: 'A highly optimized calling app designed to minimize data consumption and keep seafarers reliably connected to their loved ones during long marine transits under severe satellite limitations.',
    category: 'ui',
    tags: ['UI/UX', 'Product Design', 'VoIP Client', 'Offline Research'],
    role: 'Lead UI/UX Designer',
    duration: '8 Weeks · 2025',
    platform: 'Mobile (Android & iOS)',
    tools: ['Figma', 'WebRTC Protocol', 'Miro', 'React Mobile'],
    mainColor: 'rgba(32,145,145,0.7)'
  },
  {
    id: 'bloom',
    title: 'Canifera',
    subtitle: 'Customized canine food & medicine customization system',
    description: 'A bespoke dog food customization app that empowers pet owners to design healthy, custom-measured food recipes from scratch, seamlessly embedding medicines and targeted vitamins.',
    category: 'branding',
    tags: ['Product Design', 'Branding', 'Canine Health', 'Interactive UX'],
    role: 'Principal Experience Designer',
    duration: '6 Weeks · 2025',
    platform: 'Tablet & Web App',
    tools: ['Figma', 'Adobe Illustrator', 'Dimension 3D', 'React'],
    mainColor: 'rgba(197,90,63,0.7)'
  },
  {
    id: 'flux',
    title: 'Livestock Migration',
    subtitle: 'Google Maps environmental awareness layers',
    description: 'An interactive geo-spatial map overlay system for Google Maps displaying the annual seasonal migrations of livestock and local wildlife to foster land safety and driver awareness.',
    category: 'visual',
    tags: ['Map Layers', 'GIS Interface', 'Google Maps API', 'Data Visualization'],
    role: 'GIS & Interactive Designer',
    duration: '5 Weeks · 2024',
    platform: 'Web & Mobile Maps',
    tools: ['Google Maps SDK', 'Figma', 'D3.js Visualization', 'Mapbox API'],
    mainColor: 'rgba(80,100,240,0.7)'
  },
  {
    id: 'grid-studies',
    title: 'EquipScan',
    subtitle: 'High-speed industrial storage inventory tracking app',
    description: 'An enterprise hardware and equipment storage tracking system that utilizes high-performance offline scans, structured grids, and instant audio feedback keys.',
    category: 'ui',
    tags: ['Industrial UX', 'Inventory Systems', 'Mobile Scanner', 'Offline Design'],
    role: 'Systems & Interface Designer',
    duration: 'May 2026 · Protothon 2026 Submission',
    platform: 'Web & Rugged Scanning Terminals',
    tools: ['Figma', 'Kotlin Android', 'Acapela Speech TTS', 'Tailwind Grid'],
    mainColor: 'rgba(230,90,70,0.7)'
  }
];

const SKILLS: SkillItem[] = [
  {
    num: '01',
    name: 'UI / UX Design',
    description: 'Creating high-fidelity wireframes, responsive prototypes, and interactive experiences in Figma.'
  },
  {
    num: '02',
    name: 'Research & Strategy',
    description: 'Conducting ethnography, thematic syntheses, empathy mapping, and setting qualitative goals.'
  },
  {
    num: '03',
    name: 'Visual Design',
    description: 'Establishing strong grid discipline, editorial pairing, typographical rhythm, and layout.'
  },
  {
    num: '04',
    name: 'Branding & Identity',
    description: 'Synthesizing core values into clean logomarks, color tokens, visual standards, and styles.'
  }
];

const INSIGHTS: ResearchInsight[] = [
  {
    stat: '70%',
    text: 'Mental Isolation',
    description: '70% of seafarers report intense isolation within the first month due to disconnect from family.'
  },
  {
    stat: '1-5 Mbps',
    text: 'Severe Constraints',
    description: 'Average satellite bandwidth of 1-5 Mbps shared across 20+ crew, making standard apps completely drop connection.'
  },
  {
    stat: 'Text Priority',
    text: 'Form factor shift',
    description: 'Crew prioritize text-based check-ins over calling due to high cost and high drop rates of streaming packages.'
  },
  {
    stat: '6-12 Hrs',
    text: 'Shore Windows',
    description: 'Shore leave provides a short 6-12 hour window where high-volume data sync can realistically be offloaded.'
  }
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Discovery & Mapping',
    description: 'Mapping user context, schedules, and connectivity bottlenecks.',
    iconName: 'Search'
  },
  {
    step: 'Step 02',
    title: 'Concept & Sketching',
    description: 'Rapid ideation with paper and pencil to explore structure without pixel noise.',
    iconName: 'PenTool'
  },
  {
    step: 'Step 03',
    title: 'Wireframes & IA',
    description: 'Structuring clear hierarchies, low-threshold flows, and navigation states.',
    iconName: 'Layout'
  },
  {
    step: 'Step 04',
    title: 'Visual Design System',
    description: 'Passing WCAG checks for low-light cabins, color styling, and micro-hierarchy.',
    iconName: 'Palette'
  },
  {
    step: 'Step 05',
    title: 'Interact & Iterate',
    description: 'Interactive usability trials with users to stress test offline state triggers.',
    iconName: 'CheckCircle'
  }
];

const TIMELINE: TimelineItem[] = [
  {
    year: '2024 – Present',
    title: 'Bachelor of Design (B.Des)',
    institution: 'National Institute of Design',
    description: 'Immersive training in design process, human-computer interaction, grid structure, and visual semantics. Active contributor in student design committee.'
  },
  {
    year: '2023',
    title: 'Self-Directed UX Study & Freelance Projects',
    institution: 'Online & Local Clients',
    description: 'Mastered typography pairing, responsive design principles, and collaborative tools. Redesigned a food-sharing concept and a local community center schedule system.'
  },
  {
    year: '2022',
    title: 'Visual Foundations & Storytelling',
    institution: 'Photography Studio & Workshops',
    description: 'Developed an eye for light, spatial composition, and micro-framing using manual 35mm film cameras. This became the design foundation for my graphical systems.'
  }
];

const INTERESTS: InterestItem[] = [
  {
    icon: '',
    title: 'Film Photography',
    description: 'Shooting 35mm formats. The budget limitation of 24 or 36 exposures teaches deep patience and intentional framing.'
  },
  {
    icon: '',
    title: 'Design Writing',
    description: 'Reading design-criticism collections, Swiss catalog designs, and documenting micro-interactions.'
  },
  {
    icon: '',
    title: 'Accessible Computing',
    description: 'Fascinated by lightweight web architecture, offline-first apps, and technology that serves high-need conditions.'
  }
];


// ==========================================
// FILE: InteractiveMockups.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface InteractiveSectionProps {
  projectId: string;
}

// ─────────────────────────────────────────────────────────────
// 1. LO-FI WIREFRAMES WITH INTERACTIVE SPEC HOTSPOTS
// ─────────────────────────────────────────────────────────────
function LoFiWireframeSection({ projectId }: InteractiveSectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const wireframeSpecs: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    hotspots: { x: number; y: number; label: string; detail: string }[];
  }> = {
    portcall: {
      title: "SeaCall Lofi Architecture",
      subtitle: "Low-Bandwidth Mobile Dial UI Wireframe",
      description: "Early validation model plotting vocal codec constraints, high-latency outgoing queues, and satellite status beacons to maximize offline comfort.",
      hotspots: [
        { x: 12, y: 15, label: "A1", detail: "Satellite State HUD: Tracks real-time sector latency instead of misleading green signal bars." },
        { x: 50, y: 25, label: "A2", detail: "Dynamic Quality Multiplier: Interactive slider scales codec compression strictly from 6.0kbps down to 1.2kbps." },
        { x: 50, y: 45, label: "A3", detail: "Byte-Buffered Audio Dial: Core dial trigger that bundles voice packet sequences locally inside an SQLite outbox row." },
        { x: 50, y: 90, label: "A4", detail: "Outbox Call Queue Cache: Persistent table containing scheduled outgoing calls awaiting regional satellite burst cycles." }
      ]
    },
    bloom: {
      title: "Canifera Recipe Lab Wireframe",
      subtitle: "Canine Medicated Meal Customizer Blueprint",
      description: "An adaptive grid system detailing raw percentage values, custom dosage fields, and medical alert margins.",
      hotspots: [
        { x: 25, y: 18, label: "B1", detail: "Protein Base Deck: Dual column layout containing selectable meats, starches, and fiber binders." },
        { x: 75, y: 35, label: "B2", detail: "Pharmaceutical Injection Interface: Direct dropdowns to select and dosage veterinary prescriptions." },
        { x: 30, y: 55, label: "B3", detail: "Medication Contraindication Engine: Background rules alert when specific vitamins conflict with medications." },
        { x: 50, y: 85, label: "B4", detail: "Dynamic Gram Weight Balance Calibrator: Synchronous recipe dials tracking moisture ratios and calorie count." }
      ]
    },
    flux: {
      title: "Livestock Maps Interface Wireframe",
      subtitle: "Geo-Spatial Corridor Overlays Blueprint",
      description: "Architectural map interface layout for responsive canvas overlays, collision warning coordinates, and herd transits guides.",
      hotspots: [
        { x: 15, y: 15, label: "C1", detail: "Map Control Layers Panel: Vector toggles to display specific wildlife transits, herd sectors, or safe zones." },
        { x: 62, y: 38, label: "C2", detail: "Migration Corridor Vector Paths: Smooth geo-anchored tracking lines with dynamic opacity sliders." },
        { x: 50, y: 65, label: "C3", detail: "Highway Collision Hazard Zones: Alert bubbles popping up on state intersections with real-time risk scores." },
        { x: 85, y: 88, label: "C4", detail: "Crowdsourced Pastoralist Input System: Under-two-taps report widget to record wildlife proximity coordinates." }
      ]
    },
    "grid-studies": {
      title: "EquipScan Trace Blueprint",
      subtitle: "Protothon 2026 Submission Design Mock",
      description: "High-contrast tactical layout designed for rapid barcode scanning, real-time trace telemetry search index, and offline-first persistence.",
      hotspots: [
        { x: 50, y: 12, label: "D1", detail: "Smart Trace Searcher: Touch-responsive search index adapter supporting physical/numeric input queries." },
        { x: 50, y: 44, label: "D2", detail: "Active Heatmap Inventory Matrix: High-density RFID tracking cells reflecting item quantity, temperature readings, and stock status." },
        { x: 18, y: 78, label: "D3", detail: "Synthetically Voiced Logs: In-ear feedback synthesizer triggering instant audio audit records during low-visibility operations." },
        { x: 50, y: 91, label: "D4", detail: "Offline Vault Index: DB storage proving zero network dependency, caching records directly inside local memory blocks." }
      ]
    }
  };

  const spec = wireframeSpecs[projectId] || wireframeSpecs.portcall;

  return (
    <div className="w-full bg-[var(--bg)] border-b border-[var(--border)] py-16 px-6 md:px-12 relative z-10" id="lo-fi-wireframes-section">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-2">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>Phase 01 // Structural Blueprint</span>
            </div>
            <h2 className="font-serif text-2.5xl md:text-3.5xl font-medium text-[var(--text)]">
              Interactive Lo-Fi Skeletal System
            </h2>
            <p className="font-sans text-xs md:text-sm text-[var(--muted)] max-w-2xl mt-2">
              Before visual styling, we validated interaction hierarchies. Hover or tap the hotspot anchors on the schematic map to inspect structural rules and responsive layout guidelines.
            </p>
          </div>
          <div className="text-[10px] font-mono text-[var(--muted)] border border-dashed border-[var(--border)] p-2 max-w-fit mt-4 md:mt-0 uppercase rounded bg-[var(--bg3)]">
            📎 Graph Schema // Grid: 10px Baseline
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Schematic Draft Container */}
          <div className="lg:col-span-7 bg-[var(--bg3)] border border-[var(--border)] rounded p-4 md:p-8 flex items-center justify-center relative min-h-[460px] overflow-hidden">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 dark:opacity-5 pointer-events-none" />
            
            {/* Structural wireframe skeleton */}
            <div className="relative w-full max-w-[340px] aspect-[9/16] bg-[var(--bg)] border border-[var(--border)] rounded p-4 flex flex-col justify-between shadow-lg select-none">
              
              {/* Outer Wireframe Diagonal Criss-cross underlay helper */}
              <div className="absolute inset-x-4 inset-y-4 border border-dashed border-[var(--border)] opacity-30 flex items-center justify-center pointer-events-none">
                <svg className="w-full h-full text-[var(--muted)]" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                </svg>
              </div>

              {/* Wireframe UI Content representation based on project */}
              {projectId === 'portcall' && (
                <div className="relative z-10 flex flex-col justify-between h-full text-[9px] font-mono text-[var(--muted)] py-2">
                  <div className="border border-dashed border-[var(--border)] p-2 text-center">
                    <span>STATUS: 4.8kbps &bull; LAT_HUD_A1</span>
                  </div>
                  <div className="space-y-2 mt-4 flex-1 flex flex-col justify-center">
                    <div className="h-4 border border-dashed border-[var(--border)] flex items-center justify-center">CO_SECTOR // DEEP_SEA_V</div>
                    <div className="h-10 border border-dashed border-[var(--border)] flex items-center justify-center text-center">VOIP_BIT_RATE_SLIDER_A2</div>
                    <div className="w-16 h-16 rounded-full border border-dashed border-[var(--border)] mx-auto flex items-center justify-center text-center leading-none text-[8px]">
                      DIAL_VOIP_A3
                    </div>
                  </div>
                  <div className="border border-dashed border-[var(--border)] p-2 text-center h-16 flex items-center justify-center uppercase text-[8px]">
                    OUTBOX_CALL_QUEUE_A4 (CACHED TABLES)
                  </div>
                </div>
              )}

              {projectId === 'bloom' && (
                <div className="relative z-10 flex flex-col justify-between h-full text-[9px] font-mono text-[var(--muted)] py-1">
                  <div className="border border-dashed border-[var(--border)] p-2 text-center font-bold">
                    CANIFERA MED RECIPE SYSTEM
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="h-16 border border-dashed border-[var(--border)] flex items-center justify-center text-center uppercase text-[8px]">INGREDIENT_DECK_B1</div>
                    <div className="h-16 border border-dashed border-[var(--border)] flex items-center justify-center text-center uppercase text-[8px]">PRE_DROPDOWN_B2</div>
                  </div>
                  <div className="my-3 border border-dashed border-[var(--border)] p-2 text-center uppercase text-[7.5px] leading-tight">
                    CONTRAINDICATION_RULES_B3 &bull; MEDICINE GUARDRAIL
                  </div>
                  <div className="border border-dashed border-[var(--border)] p-2 text-center uppercase text-[8px] h-12 flex items-center justify-center font-bold">
                    GRAM_CALIBRATOR_B4 (Moisture & Cal)
                  </div>
                </div>
              )}

              {projectId === 'flux' && (
                <div className="relative z-10 flex flex-col justify-between h-full text-[9px] font-mono text-[var(--muted)] py-1">
                  <div className="border border-dashed border-[var(--border)] p-2 text-center uppercase text-[8px] flex justify-between">
                    <span>MAP HUD layers_C1</span>
                    <span>OPAC: 40%</span>
                  </div>
                  <div className="flex-1 border border-dashed border-[var(--border)] my-3 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-full h-full text-[var(--border)]" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3"/>
                        <path d="M10,20 L90,80" stroke="var(--border)" strokeWidth="1" strokeDasharray="2 2" />
                        <text x="50" y="45" fontSize="6" fontFamily="monospace" fill="currentColor" textAnchor="middle">CORRIDOR_V_C2</text>
                      </svg>
                    </div>
                    <div className="p-1 px-2 border border-dashed border-red-400 bg-red-400/5 text-red-500 text-[6.5px] font-bold rounded relative top-4">
                      ALERT_ZONE: INTERSECT_C3
                    </div>
                  </div>
                  <div className="border border-dashed border-[var(--border)] p-2 text-center uppercase text-[8px] h-10 flex items-center justify-center">
                    CROWD_INPUT_TAP_C4 // GPS_POINT
                  </div>
                </div>
              )}

              {projectId === 'grid-studies' && (
                <div className="relative z-10 flex flex-col justify-between h-full text-[9.5px] font-mono text-[var(--muted)] py-1.5">
                  <div className="border border-dashed border-[var(--border)] p-2.5 rounded-sm text-center uppercase">
                    🔍 TRACE_SEARCH_INDEX // [D1]
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 my-4 flex-grow h-36">
                    <div className="border border-dashed border-[#f97316]/60 bg-orange-500/5 p-2 rounded-sm flex flex-col justify-between text-[7.5px] uppercase">
                      <span>CELL_01A // [D2]</span>
                      <span className="text-[#f97316] font-bold">QTY: 284</span>
                      <span>TEMP: 21°C</span>
                    </div>
                    <div className="border border-dashed border-[var(--border)] p-2 rounded-sm flex flex-col justify-between text-[7.5px] uppercase">
                      <span>CELL_02B // ACTIVE</span>
                      <span className="text-[var(--text)] font-semibold">QTY: 112</span>
                      <span>TEMP: 19°C</span>
                    </div>
                    <div className="border border-dashed border-[var(--border)] p-2 rounded-sm flex flex-col justify-between text-[7.5px] uppercase col-span-2">
                      <div className="flex justify-between items-center text-[7px] text-zinc-500 font-bold">
                        <span>RFID_READER: ST_901</span>
                        <span className="text-emerald-500">MAY 2026 // PROTOTHON</span>
                      </div>
                    </div>
                  </div>

                  <div className="border border-dashed border-[var(--border)] p-2 rounded-sm text-center uppercase text-[8px] mb-2 flex justify-between items-center px-3">
                    <span>📣 SYNTH VOICE ENG [D3]</span>
                    <span className="text-rose-500 font-bold">ON // TTS</span>
                  </div>

                  <div className="border border-dashed border-[var(--border)] p-2 rounded-sm text-center uppercase text-[8px] font-bold bg-[var(--bg3)]/50">
                    💿 OFFLINE_DB_VAULT [D4] // 0% INTERNET
                  </div>
                </div>
              )}

              {/* Hotspot triggers */}
              {spec.hotspots.map((pt, i) => (
                <button
                  key={i}
                  className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-mono font-bold tracking-tighter border transition-all z-20 cursor-pointer shadow-md focus:outline-none ${
                    activeHotspot === i 
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)] scale-125' 
                      : 'bg-[var(--card)] hover:bg-[var(--bg2)] text-[var(--text)] border-[var(--border)]'
                  }`}
                  style={{ left: `${pt.x}%`, top: `${pt.y}%`, transform: 'translate(-50%, -50%)' }}
                  onClick={() => setActiveHotspot(activeHotspot === i ? null : i)}
                >
                  {pt.label}
                </button>
              ))}

            </div>
          </div>

          {/* Wireframe Details Panel */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between border border-[var(--border)] bg-[var(--bg2)] p-6 md:p-8 rounded h-full min-h-[460px]">
            <div className="space-y-6">
              <div className="border-b border-[var(--border)] pb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent)] block mb-1">Interactive Wireframe Deck</span>
                <h3 className="font-serif text-2xl text-[var(--text)] leading-tight">{spec.title}</h3>
                <p className="text-xs uppercase tracking-wider font-mono text-[var(--muted)] mt-1">{spec.subtitle}</p>
              </div>

              <div className="text-xs text-[var(--text)] leading-relaxed font-sans bg-[var(--bg3)] p-4 border border-[var(--border)] rounded">
                💡 <span className="font-semibold text-[var(--accent)]">Project Goal check:</span> {spec.description}
              </div>

              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-[var(--muted)] block mb-3 font-semibold">Wireframe Specification Markers</span>
                <div className="space-y-3">
                  {spec.hotspots.map((pt, i) => (
                    <button
                      key={i}
                      className={`w-full text-left p-3.5 border rounded-sm flex gap-4 transition-all duration-300 items-start cursor-pointer focus:outline-none ${
                        activeHotspot === i 
                          ? 'bg-[var(--bg)] border-[var(--accent)] shadow-sm' 
                          : 'bg-transparent border-[var(--border)] hover:border-[var(--text)]/20'
                      }`}
                      onClick={() => setActiveHotspot(i)}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold font-mono transition-colors ${
                        activeHotspot === i ? 'bg-[var(--accent)] text-white' : 'bg-[var(--border)] text-[var(--muted)]'
                      }`}>
                        {pt.label}
                      </span>
                      <div className="flex-1">
                        <span className="text-xs font-mono font-bold text-[var(--text)] uppercase block">{pt.detail.split(':')[0]}</span>
                        <span className="text-[11px] text-[var(--muted)] leading-relaxed block mt-0.5">{pt.detail.split(':').slice(1).join(':')}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-4 mt-6 text-[10px] text-center font-mono text-[var(--muted)] uppercase tracking-wider">
              {activeHotspot !== null 
                ? `Currently Inspecting Specification Element [${spec.hotspots[activeHotspot].label}]` 
                : "Select or tap an active hotspot coordinate to inspect details"}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. HI-FI INTERACTIVE DEVICE UI MOCKUPS SHOWROOM
// ─────────────────────────────────────────────────────────────
function HiFiProductShowcase({ projectId }: InteractiveSectionProps) {
  
  // ──────────────────────────────────────────
  // SeaCall (portcall) State Operations
  // ──────────────────────────────────────────
  const [callActive, setCallActive] = useState<boolean>(true);
  const [micMuted, setMicMuted] = useState<boolean>(false);
  const [saturationBitrate, setSaturationBitrate] = useState<number>(4.8);
  const [seafarerSignalLoss, setSeafarerSignalLoss] = useState<boolean>(false);
  const [satelliteLowLight, setSatelliteLowLight] = useState<boolean>(true);

  // ──────────────────────────────────────────
  // Canifera (bloom) State Operations
  // ──────────────────────────────────────────
  const [baseProtein, setBaseProtein] = useState<string>("BEEF"); // BEEF, SALMON, SWEET_POTAT
  const [portionGrams, setPortionGrams] = useState<number>(250);
  const [activeMedicine, setActiveMedicine] = useState<string>("NexGard Flea Control & Wormer");
  const [medDoseMg, setMedDoseMg] = useState<number>(20); // mg
  const [vetWarningDetected, setVetWarningDetected] = useState<boolean>(false);
  const [caniferaRecipeLog, setCaniferaRecipeLog] = useState<{ protein: string, portion: number, med: string, mg: number }[]>([]);

  // ──────────────────────────────────────────
  // Livestock Migration (flux) State Operations
  // ──────────────────────────────────────────
  const [activeMapsZone, setActiveMapsZone] = useState<string>("Wyoming Corridor A");
  const [mapsRiskLevel, setMapsRiskLevel] = useState<"Low" | "Moderate" | "Critical">("Critical");
  const [gpsTrackerFrequency, setGpsTrackerFrequency] = useState<number>(1000); // ms
  const [showWildlifeLayer, setShowWildlifeLayer] = useState<boolean>(true);
  const [reportedIncidentLat, setReportedIncidentLat] = useState<string>("41.3850° N");
  const [incidentLogs, setIncidentLogs] = useState<{ id: string, route: string, urgency: string }[]>([
    { id: "M01", route: "Interstate-80 Highway Area", urgency: "High - Elks Transit" }
  ]);

  // ──────────────────────────────────────────
  // EquipScan (grid-studies) State Operations
  // ──────────────────────────────────────────
  const [lastScannedBarcode, setLastScannedBarcode] = useState<string>("BAR-5016259002");
  const [inventoryGridItems, setInventoryGridItems] = useState<{ id: string, name: string, qty: number, loc: string }[]>([
    { id: "01", name: "Heavy M16 Steel Bolts", qty: 284, loc: "Aisle 4 / Shelf B" },
    { id: "02", name: "Copper Hydraulic Coils", qty: 45, loc: "Aisle 2 / Shelf C" },
    { id: "03", name: "Neoprene Gaskets 10in", qty: 112, loc: "Aisle 1 / Shelf A" },
    { id: "04", name: "High-Tensile Cable Ties", qty: 730, loc: "Aisle 8 / Shelf F" },
    { id: "05", name: "CAT-6 Plenum Spools", qty: 12, loc: "Aisle 3 / Shelf E" },
    { id: "06", name: "Brass Fitting Couplers", qty: 94, loc: "Aisle 4 / Shelf D" }
  ]);
  const [scanStatusLogs, setScanStatusLogs] = useState<string[]>(["Terminal initialized offline", "M16 Bolts count audited : 284"]);
  const [highContrastMode, setHighContrastMode] = useState<boolean>(true);
  const [equipScanTab, setEquipScanTab] = useState<'production' | 'simulation'>('production');

  // Trigger TTS voice feedback simulator
  const triggerAuditorySpeech = (phrase: string) => {
    setScanStatusLogs(prev => [`Speech Synthesizer TTS: "${phrase}"`, ...prev.slice(0, 5)]);
  };

  const handleCreateRecipe = () => {
    setCaniferaRecipeLog(prev => [
      { protein: baseProtein, portion: portionGrams, med: activeMedicine, mg: medDoseMg },
      ...prev
    ]);
    triggerAuditorySpeech(`Veterinary recipe for ${baseProtein} portion at ${portionGrams} grams compiled successfully.`);
  };

  const incrementInventoryQty = (index: number) => {
    const nextList = [...inventoryGridItems];
    nextList[index].qty += 50;
    setInventoryGridItems(nextList);
    triggerAuditorySpeech(`Audited new quantity for ${nextList[index].name} is ${nextList[index].qty}.`);
  };

  return (
    <div className="w-full bg-[var(--bg2)] border-b border-[var(--border)] py-20 px-6 md:px-12 relative z-10" id="hi-fi-device-mockups-showroom">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent2)] animate-pulse" />
              <span>Phase 02 // Interactive Interface Screen</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-[var(--text)]">
              Interactive Design Preview
            </h2>
            <p className="font-sans text-xs md:text-sm text-[var(--muted)] max-w-2xl mt-3 leading-relaxed">
              Play with the fully functioning final device mockups. These interfaces demonstrate exact UX paradigms, real component interactions, and structural layouts matching specific target industries.
            </p>
          </div>
          <div className="text-[10px] font-mono text-[var(--accent2)] border border-[var(--accent2)]/25 px-3 py-1.5 uppercase rounded bg-[var(--accent2)]/5 tracking-widest mt-6 md:mt-0 font-semibold">
            Active Simulator // Sandbox Mode Enabled
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            DEVICE VIEW 1: SEACALL (portcall) PHONE APP SCREEN
            ───────────────────────────────────────────────────────────── */}
        {projectId === 'portcall' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Columns - Device Chassis Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className={`relative w-[320px] h-[640px] rounded-[42px] border-[10px] border-[#1f2937] shadow-2xl overflow-hidden transition-all duration-300 ${
                satelliteLowLight ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-slate-900 border-slate-700'
              }`}>
                {/* Speaker Grill & Camera Punchhole */}
                <div className="absolute top-0 inset-x-0 h-7 bg-black z-30 flex items-center justify-center gap-3">
                  <span className="w-16 h-1 rounded bg-zinc-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-750" />
                </div>

                {/* Simulated Screen Content Container */}
                <div className="relative w-full h-full pt-8 pb-5 px-5 flex flex-col justify-between font-mono text-[10px]">
                  
                  {/* Mock Phone Status Header */}
                  <div className="flex justify-between items-center py-2 border-b border-zinc-800 pb-2 mb-2 font-mono text-[8px] tracking-tight">
                    <span className="flex items-center gap-1.5 text-[var(--accent)] font-semibold uppercase">
                      <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full animate-pulse" />
                      SeaCall SAT_STREAMER_v1.0
                    </span>
                    <span className="text-zinc-500 flex items-center gap-1">
                      <Wifi size={10} className="stroke-2 text-[var(--accent2)]" />
                      LAT: 1250ms
                    </span>
                  </div>

                  {/* Incoming Caller ID card */}
                  <div className={`p-4 border border-dashed rounded flex flex-col items-center justify-center text-center py-6 block ${
                    satelliteLowLight ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-slate-300 shadow-sm'
                  }`}>
                    <div className="w-16 h-16 rounded-full bg-[var(--accent2)]/10 border-2 border-[var(--accent2)] flex items-center justify-center text-[var(--accent2)] mb-3">
                      <User size={24} />
                    </div>
                    <span className="text-xs uppercase font-bold tracking-wider font-sans text-[var(--text)]">Mama // Home (India)</span>
                    <span className="text-[8px] font-mono text-[var(--muted)] uppercase tracking-wider mt-1 block">Satellite Dial Sequence #VOIP_09B</span>
                    
                    {/* Real-time calling state */}
                    <div className="mt-4 inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full text-[8px] uppercase tracking-widest animate-pulse">
                      {callActive ? 'Voice Connection Stable' : 'VoIP Stream Idle'}
                    </div>
                  </div>

                  {/* Compression Bitrate & Quality Gauge Slider */}
                  <div className={`p-3.5 border rounded-sm ${
                    satelliteLowLight ? 'bg-zinc-900/45 border-zinc-800' : 'bg-white border-slate-300 shadow-sm'
                  }`}>
                    <div className="flex justify-between text-[8px] text-[var(--muted)] uppercase tracking-wider mb-2 font-semibold">
                      <span>Codec compression rate</span>
                      <span className="text-[var(--accent)] font-bold">{saturationBitrate.toFixed(1)} Kbps (Low)</span>
                    </div>
                    
                    {/* Simulated visual stream codec wave */}
                    <div className="w-full h-10 border border-dashed border-[var(--border)] rounded flex items-center justify-center my-2.5 overflow-hidden bg-black/20">
                      <svg className={`w-full h-8 text-[var(--accent2)] ${callActive ? 'animate-pulse' : 'opacity-20'}`} viewBox="0 0 100 20">
                        <path 
                          d={`M0,10 Q20,${10 - (10 - saturationBitrate) * 2} 40,10 T80,10 T100,10`} 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="1.2" 
                        />
                        <path 
                          d={`M0,10 Q25,${10 + (10 - saturationBitrate)} 50,10 T100,10`} 
                          fill="none" 
                          stroke="var(--accent)" 
                          strokeWidth="0.8" 
                          strokeDasharray="1.5 1.5"
                          opacity="0.6"
                        />
                      </svg>
                    </div>

                    <input 
                      type="range"
                      min="1.2"
                      max="6.0"
                      step="0.4"
                      value={saturationBitrate}
                      onChange={(e) => setSaturationBitrate(parseFloat(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer mt-1"
                    />
                    <div className="flex justify-between text-[7px] text-zinc-500 font-bold uppercase mt-1">
                      <span>1.2kbps Super-compressed</span>
                      <span>6.0kbps Standard</span>
                    </div>
                  </div>

                  {/* Satellite Packet Logs HUD section */}
                  <div className={`p-3 border rounded text-[7.5px] font-mono leading-tight space-y-1 block ${
                    satelliteLowLight ? 'bg-zinc-950/90 border-zinc-900 text-zinc-400' : 'bg-zinc-100 border-slate-200 text-slate-600'
                  }`}>
                    <div className="text-[8px] font-semibold text-[var(--text)] border-b border-dashed border-[var(--border)] pb-1 mb-1 uppercase text-left">
                      衛星通信 logs // Uplink Burst Buffer
                    </div>
                    <div className="flex justify-between"><span>Voice Packet Size:</span> <span className="text-[var(--accent)]">32 Bytes</span></div>
                    <div className="flex justify-between"><span>Packet Loss Risk:</span> <span className={seafarerSignalLoss ? 'text-red-400 font-bold' : 'text-emerald-400'}>{seafarerSignalLoss ? 'MUTING CRITICAL' : '0.00% SAFE'}</span></div>
                    <div className="flex justify-between"><span>Byte Rate Threshold:</span> <span>{(saturationBitrate * 128).toFixed(0)} Bytes/S</span></div>
                  </div>

                  {/* Interactive Button Array controls inside handset */}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button 
                      onClick={() => setCallActive(!callActive)}
                      className={`py-2 text-[8px] font-bold uppercase tracking-widest cursor-pointer rounded-sm border focus:outline-none ${
                        callActive 
                          ? 'bg-red-600 hover:bg-red-700 text-white border-red-600' 
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                      }`}
                    >
                      {callActive ? 'Terminate Call' : 'Establish Call'}
                    </button>
                    <button 
                      onClick={() => setSeafarerSignalLoss(!seafarerSignalLoss)}
                      className={`py-2 text-[8px] font-bold uppercase tracking-widest cursor-pointer rounded-sm border focus:outline-none ${
                        seafarerSignalLoss 
                          ? 'bg-amber-600 border-amber-500 text-white' 
                          : 'bg-transparent border-[var(--border)] text-[var(--text)] hover:bg-[var(--bg2)]'
                      }`}
                    >
                      {seafarerSignalLoss ? 'Clear Signal Loss' : 'Simulate Signal Loss'}
                    </button>
                  </div>

                </div>
              </div>
            </div>

            {/* Right Columns - Interactive Documentation / Stats */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent)] block font-semibold mb-2">SeaCall Final UI Specifications</span>
                <h3 className="font-serif text-3xl text-[var(--text)] leading-tight">By-the-Byte VoIP Connection System</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mt-4">
                  SeaCall’s mobile interface was strictly engineered and user-tested to alleviate communication anxiety under stressful environments. By displaying active latency, compression streams, and keeping UI rendering weights to under 5KB total, seafarers can feel fully grounded and in focus even with severe marine satellite dropouts.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-[var(--border)] bg-[var(--bg3)] rounded">
                  <span className="text-[9px] uppercase font-mono text-[var(--muted)] block">VoIP stream latency</span>
                  <span className="text-xl font-bold font-mono text-[var(--text)] block mt-1">1250ms OK</span>
                  <span className="text-[9px] text-[var(--muted)] font-mono leading-relaxed block mt-1 uppercase">Satellite sector loop calibrated for deep-sea routes.</span>
                </div>
                <div className="p-4 border border-[var(--border)] bg-[var(--bg3)] rounded">
                  <span className="text-[9px] uppercase font-mono text-[var(--muted)] block">Amoled Night mode</span>
                  <button 
                    onClick={() => setSatelliteLowLight(!satelliteLowLight)}
                    className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase text-[var(--accent2)] cursor-pointer focus:outline-none"
                  >
                    {satelliteLowLight ? '🌙 Night mode ON' : '☀️ Day mode ON'}
                  </button>
                  <span className="text-[9px] text-[var(--muted)] font-mono leading-relaxed block mt-1.5 uppercase">Low light AMOLED standards to restrict sailor sleep cycles fatigue.</span>
                </div>
              </div>

              <div className="border border-dashed border-[var(--border)] p-4 rounded bg-[var(--bg)]">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[var(--text)] block mb-2">📚 Portfolio Note: Codec Design Concept</span>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  "For extreme bandwidth reduction at sea, traditional visual avatars are discarded. The voice compression is visualized in real-time as a lightweight scalar vector SVG line, giving the user direct spatial security without heavy network packet calls."
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            DEVICE VIEW 2: CANIFERA (bloom) TABLET DIAL SCREEN
            ───────────────────────────────────────────────────────────── */}
        {projectId === 'bloom' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Columns - Tablet chassis layout */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-[24px] border-[14px] border-[#1d2430] bg-[#0b0f19] text-[#cbd5e1] shadow-2xl overflow-hidden p-[20px] flex flex-col justify-between font-sans">
                
                {/* Simulated bezel status indicators */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-2 rounded-full bg-zinc-800" />

                {/* Tablet content top bar area */}
                <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-1.5 rounded-sm bg-orange-500 text-[#0b0f19] font-mono text-[8px] font-bold">CAN_GEN_v2.1</span>
                    <span className="text-xs font-bold tracking-tight text-white uppercase font-serif">Canifera Customized Canine Formulation Laboratory</span>
                  </div>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                    VET WARNING SYSTEMS: SECURE
                  </span>
                </div>

                {/* Customizer workspace split */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 items-stretch overflow-hidden">
                  
                  {/* Left formulation controller */}
                  <div className="md:col-span-7 bg-[#111827] border border-zinc-800 rounded p-4 flex flex-col justify-between text-xs space-y-3">
                    
                    {/* Protein selector cards */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-zinc-400 font-mono block mb-2 font-semibold">Select Base Meat Protein</span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { key: "BEEF", label: "Beef Stew", bg: "bg-red-500/20 text-red-400 border-red-500/30" },
                          { key: "SALMON", label: "Wild Salmon", bg: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
                          { key: "OATS", label: "Gluten Sweet Potato", bg: "bg-amber-500/20 text-yellow-400 border-amber-500/30" }
                        ].map((m) => (
                          <button
                            key={m.key}
                            onClick={() => {
                              setBaseProtein(m.key);
                              if (m.key === "OATS" && activeMedicine.includes("Wormer")) {
                                setVetWarningDetected(true);
                              } else {
                                setVetWarningDetected(false);
                              }
                            }}
                            className={`p-2 border text-left rounded-sm font-medium transition-all cursor-pointer block ${
                              baseProtein === m.key 
                                ? 'bg-orange-500/10 text-orange-400 border-orange-400' 
                                : 'bg-[#1f2937] border-zinc-800 text-zinc-400'
                            }`}
                          >
                            <span className="text-[10px] block font-bold uppercase leading-none">{m.label.split(' ')[0]}</span>
                            <span className="text-[7.5px] text-zinc-500 mt-1 uppercase block">{m.label.split(' ').slice(1).join(' ') || 'Base'}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Weight portions control */}
                    <div>
                      <div className="flex justify-between items-center text-[9px] uppercase font-mono text-zinc-400 mb-1 font-semibold">
                        <span>Meal portion weight</span>
                        <span className="text-white font-bold">{portionGrams} Grams / Mix</span>
                      </div>
                      <input 
                        type="range"
                        min="50"
                        max="800"
                        step="50"
                        value={portionGrams}
                        onChange={(e) => setPortionGrams(parseInt(e.target.value))}
                        className="w-full accent-orange-500 cursor-pointer"
                      />
                    </div>

                    {/* Vet medicine injection slot dropdown */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-zinc-400 font-mono block mb-1 font-semibold">Incorporate Pharmaceutical Grade Meds</span>
                      <select 
                        value={activeMedicine}
                        onChange={(e) => {
                          setActiveMedicine(e.target.value);
                          if (baseProtein === "OATS" && e.target.value.includes("Wormer")) {
                            setVetWarningDetected(true);
                          } else {
                            setVetWarningDetected(false);
                          }
                        }}
                        className="w-full bg-[#1f2937] border border-zinc-800 text-zinc-200 p-2.5 rounded text-[10.5px] cursor-pointer focus:outline-none"
                      >
                        <option value="NexGard Flea Control & Wormer">NexGard Flea Control & Wormer (Target Oral Chew)</option>
                        <option value="Gabapentin Pain Management Liquid">Gabapentin Kidney/Pain Control Compounding</option>
                        <option value="Metacam Anti-inflammatory liquid">Metacam Hip-Dysplasia Anti-inflammatory</option>
                        <option value="Probiotics Fortiflora Binder">Fortiflora Dietary Active Binder (Powder)</option>
                      </select>
                    </div>

                    {/* Medicine dosage slider */}
                    <div>
                      <div className="flex justify-between items-center text-[9px] uppercase font-mono text-zinc-400 mb-1 font-semibold">
                        <span>Specific dosage calibrator</span>
                        <span className="text-emerald-400 font-bold">{medDoseMg} mg // VET APPROVED</span>
                      </div>
                      <input 
                        type="range"
                        min="5"
                        max="100"
                        step="5"
                        value={medDoseMg}
                        onChange={(e) => setMedDoseMg(parseInt(e.target.value))}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                    </div>

                  </div>

                  {/* Right live nutrition rendering */}
                  <div className="md:col-span-5 bg-[#1f2937] border border-zinc-800 rounded p-4 flex flex-col justify-between text-xs space-y-4">
                    
                    {/* Visual feeding bowl composition */}
                    <div className="flex-1 flex flex-col justify-center items-center">
                      <span className="text-[8px] font-mono uppercase tracking-widest text-zinc-500 block mb-2 font-bold">Live Composition Bowl</span>
                      
                      {/* Interactive graphic representation */}
                      <div className="relative w-24 h-24 rounded-full border border-dashed border-zinc-700 flex flex-col items-center justify-center relative scale-100 transition-transform">
                        <div 
                          className="absolute inset-[6px] rounded-full transition-colors duration-300"
                          style={{
                            backgroundColor: baseProtein === "BEEF" ? "rgba(239, 68, 68, 0.45)" : baseProtein === "SALMON" ? "rgba(249, 115, 22, 0.45)" : "rgba(245, 158, 11, 0.45)"
                          }}
                        />
                        <div className="absolute inset-[18px] rounded-full border border-dashed border-white/20 bg-[#111827] flex items-center justify-center flex-col text-center">
                          <span className="font-mono text-[9px] font-bold text-white uppercase">{baseProtein}</span>
                          <span className="text-[7.5px] font-mono text-[#cbd5e1] mt-0.5">{portionGrams}g portion</span>
                        </div>
                        {/* Medicine active floating label */}
                        <div className="absolute -bottom-1 -right-1.5 p-1 bg-emerald-600 font-mono text-[6.5px] font-bold text-[#0b0f19] tracking-wider rounded border border-emerald-400 animate-pulse uppercase">
                          +{medDoseMg}mg MED
                        </div>
                      </div>
                    </div>

                    {/* Proactive conflict rules logic banner */}
                    <AnimatePresence mode="wait">
                      {vetWarningDetected ? (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="p-2 border border-red-500/35 bg-red-500/10 text-red-400 font-mono text-[7.5px] leading-relaxed rounded"
                        >
                          <div className="font-bold flex items-center gap-1 uppercase text-[8px] mb-1">
                            <AlertTriangle size={11} /> 
                            VET CONFLICT WARNING
                          </div>
                          Sweet Potato starch bases limits bioavailability of anti-worming oral chews. Confirm with specialist.
                        </motion.div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="p-2 border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 font-mono text-[7.5px] leading-relaxed rounded"
                        >
                          <div className="font-bold flex items-center gap-1 uppercase text-[8px]">
                            <Check size={11} /> 
                            SAFE FORMULATION OVERLAY
                          </div>
                          Composition verified safely against regional canine hepatic tolerance matrices.
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Core formulation mix submit */}
                    <button
                      onClick={handleCreateRecipe}
                      className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-[#0b0f19] font-bold uppercase text-[9px] tracking-widest rounded transition-colors cursor-pointer focus:outline-none"
                    >
                      Process & Compile Mixture
                    </button>

                  </div>

                </div>

                {/* Tablet bottom task list */}
                <div className="border-t border-zinc-800 pt-3 mt-3 flex justify-between font-mono text-[8px] text-zinc-500 uppercase">
                  <span>SQLite active catalog: 28 prescription limits loaded</span>
                  <span>Portion accuracy threshold: &plusmn;0.5g</span>
                </div>

              </div>
            </div>

            {/* Right Columns - Info / Copywriting */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-zinc-400 block font-semibold mb-2">Canifera Formulation Console</span>
                <h3 className="font-serif text-3xl text-[var(--text)] leading-tight">Eliminating Feeding Errors for Chronic Sick Canine Care</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mt-4">
                  Dogs suffering from complex kidney, metabolic, or autoimmune disorders cannot survive on generic canned diets. In close research collaboration with veterinarians at the Canine Nutrition Association, we formatted this tablet prescription customizer interface. It mitigates ingredient contraindications interactively while letting pet owners confidently compound and measurement dosages from raw protein bases.
                </p>
              </div>

              {/* Recipe active audit queue logger */}
              <div className="border border-[var(--border)] bg-[var(--bg3)] p-4 rounded text-xs">
                <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-[var(--text)] block mb-2.5">📋 Live Compiled Recipe Log Ledger</span>
                {caniferaRecipeLog.length === 0 ? (
                  <div className="text-[10px] font-mono italic text-[var(--muted)] py-3 uppercase">Mix console idle. Use the tablet interface base protein cards to submit models.</div>
                ) : (
                  <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
                    {caniferaRecipeLog.map((item, idx) => (
                      <div key={idx} className="flex justify-between font-mono text-[8px] p-2 bg-[var(--bg)] border border-[var(--border)] rounded text-[var(--muted)] leading-tight">
                        <span className="uppercase text-[var(--text)] font-semibold">{item.protein} base ({item.portion}g)</span>
                        <span className="text-[var(--accent)] font-semibold">+{item.mg}mg {item.med.split(' ')[0]} verified</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            DEVICE VIEW 3: LIVESTOCK MIGRATION (flux) MAP PANEL SCREEN
            ───────────────────────────────────────────────────────────── */}
        {projectId === 'flux' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Columns - Vehicle HUD / Console Display */}
            <div className="lg:col-span-8 flex justify-center">
              <div className="relative w-full max-w-[640px] aspect-[16/10] rounded-xl border-[12px] border-zinc-800 bg-[#0f172a] text-slate-100 shadow-2xl overflow-hidden p-4 flex flex-col justify-between font-mono text-[10px]">
                
                {/* HUD Top panel controls */}
                <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-2 font-mono text-[8.5px] uppercase text-zinc-400">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <Map size={12} className="text-indigo-400 animate-pulse" />
                    Google Maps Wildlife Overlay Engine // HUD
                  </div>
                  <div className="flex gap-4">
                    <span>GPS Signal: High Accuracy</span>
                    <span className="text-emerald-400">Vector Render: D3-FAST ✓</span>
                  </div>
                </div>

                {/* Simulated Google Map Canvas workspace */}
                <div className="flex-1 min-h-[220px] bg-slate-950/70 border border-zinc-800 rounded relative overflow-hidden flex flex-col justify-between p-3 select-none">
                  
                  {/* Underlay Grid coordinates */}
                  <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:20px_20px] opacity-40 pointer-events-none" />

                  {/* Top Floating Map Alerts panel */}
                  <div className="z-10 flex justify-between items-start">
                    <div className="bg-slate-900/90 border border-zinc-800 p-2 rounded max-w-[180px] text-[7.5px] font-mono leading-relaxed shadow-md">
                      <span className="text-[8px] font-bold text-indigo-400 uppercase block mb-0.5">Active Corridor Scan</span>
                      <span>Target: <span className="text-white font-bold uppercase">{activeMapsZone}</span></span>
                      <div className="flex justify-between items-center mt-1.5 pt-1 border-t border-zinc-800">
                        <span>Risk Score:</span>
                        <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[7px] ${
                          mapsRiskLevel === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-500'
                        }`}>{mapsRiskLevel}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 z-10">
                      <button 
                        onClick={() => setShowWildlifeLayer(!showWildlifeLayer)}
                        className={`p-1.5 px-3 uppercase text-[7.5px] font-bold font-mono text-center rounded border cursor-pointer focus:outline-none ${
                          showWildlifeLayer 
                            ? 'bg-indigo-600 border-indigo-500 text-white' 
                            : 'bg-[#1e293b]/85 border-zinc-700 text-zinc-400 hover:bg-zinc-800'
                        }`}
                      >
                        {showWildlifeLayer ? 'Hide Wild Corridor Layer' : 'Show Wild Corridor Layer'}
                      </button>
                    </div>
                  </div>

                  {/* Mid Map Vector Drawing Layer */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <svg className="w-full h-full text-indigo-500/30 font-mono" viewBox="0 0 100 100">
                      {/* Grid lines layout */}
                      <path d="M0,50 L100,50" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                      <path d="M50,0 Q50,60 50,100" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                      
                      {/* Active migration animal trail overlays */}
                      {showWildlifeLayer && (
                        <g className="text-indigo-400">
                          {activeMapsZone.includes("A") ? (
                            <>
                              <path d="M15,20 C35,45 60,15 85,75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="animate-[pulse_1s_infinite]" />
                              <circle cx="15" cy="20" r="3" fill="var(--accent2)" />
                              <circle cx="85" cy="75" r="3" fill="var(--accent2)" />
                              <text x="35" y="30" fontSize="4.5" fill="var(--accent2)">Elks Corridor Route A</text>
                            </>
                          ) : (
                            <>
                              <path d="M10,80 C30,30 55,75 90,12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="animate-[pulse_1s_infinite]" />
                              <circle cx="10" cy="80" r="3" fill="var(--accent)" />
                              <circle cx="90" cy="12" r="3" fill="var(--accent)" />
                              <text x="45" y="40" fontSize="4.5" fill="var(--accent)">Antelopes Route B</text>
                            </>
                          )}
                        </g>
                      )}
                      
                      {/* Danger hot zone alerts on highways circles */}
                      <circle cx="50" cy="45" r="8" fill="rgba(239, 68, 68, 0.15)" stroke="red" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
                      <circle cx="50" cy="45" r="1.5" fill="red" />
                    </svg>
                  </div>

                  {/* Coordinates indicator at bottom of viewport */}
                  <div className="z-10 flex justify-between items-end bg-slate-900/90 border border-zinc-800 p-2 rounded p-1.5">
                    <div className="text-[7px]">GPS Coordinates: <span>{reportedIncidentLat} // -106.3308° W</span></div>
                    <span className="text-[7.5px] uppercase font-bold text-red-500 animate-pulse">
                      🚨 HAZARD RADIUS AREA INTERSECTION RISK
                    </span>
                  </div>

                </div>

                {/* HUD Bottom Controller triggers */}
                <div className="grid grid-cols-4 gap-2 mt-2">
                  <button 
                    onClick={() => {
                      setActiveMapsZone("Wyoming Corridor A");
                      setMapsRiskLevel("Critical");
                      setReportedIncidentLat("41.3850° N");
                    }} 
                    className={`p-2 uppercase text-[7.5px] font-bold text-center border cursor-pointer focus:outline-none ${
                      activeMapsZone.includes("A") ? 'bg-indigo-600/35 text-indigo-300 border-indigo-400' : 'border-zinc-800 hover:bg-zinc-800'
                    }`}
                  >
                    Region Sector 1
                  </button>
                  <button 
                    onClick={() => {
                      setActiveMapsZone("Montana Wilderness Route B");
                      setMapsRiskLevel("Moderate");
                      setReportedIncidentLat("44.8250° N");
                    }} 
                    className={`p-2 uppercase text-[7.5px] font-bold text-center border cursor-pointer focus:outline-none ${
                      activeMapsZone.includes("B") ? 'bg-indigo-600/35 text-indigo-300 border-indigo-400' : 'border-zinc-800 hover:bg-zinc-800'
                    }`}
                  >
                    Region Sector 2
                  </button>
                  <button 
                    onClick={() => {
                      const id = "M0" + (incidentLogs.length + 1);
                      setIncidentLogs(prev => [{ id, route: activeMapsZone, urgency: mapsRiskLevel + " Warning Triggered" }, ...prev]);
                    }} 
                    className="p-2 bg-red-600 hover:bg-red-700 text-white font-bold uppercase text-[7.5px] text-center border-none cursor-pointer focus:outline-none rounded-sm"
                  >
                    Log Signal Incident
                  </button>
                  <button 
                    onClick={() => setIncidentLogs([{ id: "M01", route: "Interstate-80 Highway Area", urgency: "High - Elks Transit" }])} 
                    className="p-2 bg-transparent hover:bg-zinc-800 text-zinc-400 border border-zinc-800 text-[7.5px] text-center font-mono cursor-pointer focus:outline-none rounded-sm"
                  >
                    Clear Incident Logs
                  </button>
                </div>

              </div>
            </div>

            {/* Right Columns - GIS layout specifications */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-indigo-400 block font-semibold mb-2">Maps Environmental Layers</span>
                <h3 className="font-serif text-3xl text-[var(--text)] leading-tight">Empowering Driver and Herder Co-existence</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mt-4">
                  Using high-precision vector trajectories overlaying standard Google Maps routes, we coordinate migration patterns of wildlife corridors directly to transit HUD screens. This gives drivers seasonal crossing proximity warnings and pastoralist herders a highly targeted geofenced transit guide.
                </p>
              </div>

              {/* Incidents tracking log ledger table */}
              <div className="border border-[var(--border)] bg-[var(--bg3)] p-4 rounded text-xs">
                <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-[var(--text)] block mb-2.5">📋 Active Wildlife Incident Logs</span>
                <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
                  {incidentLogs.map((item, idx) => (
                    <div key={idx} className="flex justify-between font-mono text-[8px] p-2 bg-[var(--bg)] border border-[var(--border)] rounded text-[var(--muted)] leading-tight">
                      <span className="uppercase text-[var(--text)] font-semibold">{item.route.split(' ')[0]} {item.id}</span>
                      <span className="text-red-400 font-semibold">{item.urgency}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            DEVICE VIEW 4: EQUIPSCAN (grid-studies) INDUSTRIAL BARCODE TERMINAL
            ───────────────────────────────────────────────────────────── */}
        {projectId === 'grid-studies' && (
          <div className="space-y-8">
            {/* Tab switchers */}
            <div className="flex justify-center border-b border-[var(--border)] pb-4 gap-4">
              <button
                onClick={() => setEquipScanTab('production')}
                className={`px-4 py-2 font-mono text-[10px] uppercase tracking-widest cursor-pointer font-bold rounded flex items-center gap-2 border transition-all duration-300 ${
                  equipScanTab === 'production'
                    ? 'bg-[#f97316] border-[#f97316] text-black shadow-lg shadow-orange-500/10'
                    : 'bg-transparent border-[var(--border)] text-[var(--text)] hover:bg-[var(--bg3)]'
                }`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse animate-duration-1000" />
                Live Deployed App (Vercel)
              </button>
              <button
                onClick={() => setEquipScanTab('simulation')}
                className={`px-4 py-2 font-mono text-[10px] uppercase tracking-widest cursor-pointer font-bold rounded flex items-center gap-2 border transition-all duration-300 ${
                  equipScanTab === 'simulation'
                    ? 'bg-[#f97316] border-[#f97316] text-black shadow-lg shadow-orange-500/10'
                    : 'bg-transparent border-[var(--border)] text-[var(--text)] hover:bg-[var(--bg3)]'
                }`}
              >
                <Sliders size={12} />
                Interactive Device Sandbox
              </button>
            </div>

            {equipScanTab === 'production' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Embedded Web Browser frame */}
                <div className="lg:col-span-8 flex flex-col justify-center">
                  <div className="relative w-full rounded-2xl border border-zinc-800 bg-[#0c0f16] shadow-2xl overflow-hidden flex flex-col">
                    
                    {/* Browser top chrome */}
                    <div className="flex justify-between items-center bg-[#151a24] px-4 py-3 border-b border-zinc-800">
                      <div className="flex items-center gap-1.5">
                        {/* Red, Yellow, Green window controls */}
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                      </div>

                      {/* URL input header bar */}
                      <div className="bg-[#0c0f16] rounded px-4 py-1 flex items-center gap-2 text-[10px] text-zinc-400 font-mono w-[380px] max-w-full justify-between shadow-inner border border-zinc-800">
                        <span className="flex items-center gap-1 opacity-75 truncate select-all">
                          <span className="text-amber-500 font-bold">https://</span>
                          equip-trace.vercel.app
                        </span>
                        <a 
                          href="https://equip-trace.vercel.app" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[#f97316] hover:underline font-bold text-[9px]"
                          title="Open application in a new window tab"
                        >
                          OPEN ↗
                        </a>
                      </div>

                      <div className="flex gap-1.5 font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-bold">
                        <span className="px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400 rounded-sm">Vercel Live</span>
                      </div>
                    </div>

                    {/* App viewport live frame */}
                    <div className="relative bg-[#0c0f16] w-full h-[540px]">
                      <iframe 
                        src="https://equip-trace.vercel.app" 
                        title="EquipScan Trace Deployed App"
                        className="w-full h-full border-none bg-[#090d16]"
                        allow="clipboard-write"
                      />
                    </div>
                  </div>
                </div>

                {/* Right details panel specifying real product deployment info */}
                <div className="lg:col-span-4 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-orange-500/10 border border-orange-500/30 text-[#f97316] text-[9px] font-mono uppercase tracking-widest font-bold mb-3">
                      🏆 Protothon 2026 Submission
                    </div>
                    <span className="text-xs uppercase font-mono tracking-widest text-[#f97316] block font-semibold mb-2">Live App Integration</span>
                    <h3 className="font-serif text-3xl text-[var(--text)] leading-tight">EquipScan Trace Live Embed</h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed mt-4">
                      This is the live production build of the <strong>EquipScan Trace app</strong> compiled and deployed on Vercel. Submitted to the prestigious <strong>Protothon 2026</strong> prototyping competition held in May, it showcases a fully responsive asset-tracking grid that maintains operations under severe signal drops.
                    </p>
                  </div>

                  <div className="p-4 border border-[var(--border)] bg-[var(--bg3)] rounded">
                    <span className="text-[9px] uppercase font-mono text-[var(--muted)] block">COMPETITION DETAILS // MAY 2026</span>
                    <span className="text-xs font-mono font-bold text-[var(--text)] block mt-1 uppercase">
                      PROTOTHON HACKATHON ENTRY 2026
                    </span>
                    <span className="text-[9px] text-[var(--muted)] font-mono leading-relaxed block mt-1.5 uppercase">
                      Evaluated on rapid offline rendering, human terminal ergonomics, and local-cache state telemetry syncing metrics.
                    </span>
                  </div>

                  <div className="border border-dashed border-[var(--border)] p-4 rounded bg-[var(--bg)]">
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[var(--text)] block mb-2">🛠️ LIVE TRACE CAPABILITIES</span>
                    <ul className="space-y-1.5 font-sans text-xs text-[var(--muted)] list-disc pl-4">
                      <li>Real-time asset telemetry index matrices</li>
                      <li>High-contrast viewport layouts for dark depots</li>
                      <li>Vocal synth logs and auditory buzzers</li>
                      <li>100% resilient sqlite data-vault buffer</li>
                    </ul>
                  </div>
                </div>

              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Columns - Industrial handheld terminal casing mockup */}
                <div className="lg:col-span-8 flex justify-center">
                  <div className="relative w-full max-w-[620px] aspect-[16/11] rounded-3xl border-[20px] border-[#374151] shadow-2xl overflow-hidden p-[16px] flex flex-col justify-between font-mono text-[10px] bg-zinc-950 text-[#f3f4f6]" style={{ outline: '4px solid #f97316' }}>
                    
                    {/* Yellow/Orange plastic rugged hardware accents on bezel */}
                    <div className="absolute top-0 left-4 w-12 h-2.5 bg-[#f97316] rounded-b-sm" />
                    <div className="absolute top-0 right-4 w-12 h-2.5 bg-[#f97316] rounded-b-sm" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#374151] rounded-t-lg z-20 flex items-center justify-center font-bold text-[#f97316] text-[8px] tracking-wide">
                      PROTOTHON-2026 v2
                    </div>

                    {/* Simulated Rugged terminal LCD workspace */}
                    <div className={`flex-1 rounded border p-4 flex flex-col justify-between overflow-hidden relative ${
                      highContrastMode ? 'bg-[#000] border-amber-600 text-[#fff]' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                    }`}>
                      
                      {/* LCD Scan Header banner */}
                      <div className="flex justify-between items-center border-b border-dashed border-zinc-800 pb-2.5 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-rose-600 text-white font-bold rounded-sm text-[8px]">OFFLINE_TRACE</span>
                          <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider">Aisle Shelf segment F4</span>
                        </div>
                        <span className="font-mono text-[8.5px] text-zinc-500 uppercase flex items-center gap-1">
                          <Volume2 size={12} className="text-rose-500 animate-pulse" />
                          Auditory TTS Logs: ON
                        </span>
                      </div>

                      {/* Dense shelving storage grid slots */}
                      <div className="grid grid-cols-3 gap-2 flex-grow overflow-auto pr-1 my-2 max-h-[170px]">
                        {inventoryGridItems.map((item, idx) => (
                          <div 
                            key={idx}
                            onClick={() => incrementInventoryQty(idx)}
                            className={`p-3.5 border rounded-sm flex flex-col justify-between min-h-[75px] cursor-pointer hover:border-amber-400 transition-colors uppercase select-none text-left ${
                              highContrastMode ? 'bg-zinc-950 border-zinc-700' : 'bg-[#18181b] border-zinc-800'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[7px] text-zinc-500 font-bold">{item.loc.split('/')[0]}</span>
                              <span className={`${item.qty < 50 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}`}>
                                {item.qty} units
                              </span>
                            </div>
                            <h4 className="text-[9.5px] font-sans font-bold text-white mt-1 leading-tight tracking-tight">{item.name}</h4>
                            <span className="text-[7px] text-zinc-500 mt-2 block tracking-wider">📍 Bin Cell {item.loc.split('/')[1] || 'Z'}</span>
                          </div>
                        ))}
                      </div>

                      {/* High Performance Barcode simulation and reader status */}
                      <div className="grid grid-cols-12 gap-2 mt-2 pt-2 border-t border-dashed border-zinc-800 z-10 items-center">
                        <div className="col-span-8 font-mono text-[8px] flex flex-col justify-center">
                          <span className="text-zinc-500 uppercase">Last scan active barcode</span>
                          <span className="font-bold text-amber-500 mt-0.5 text-[9px]">{lastScannedBarcode}</span>
                        </div>
                        
                        <button 
                          onClick={() => {
                            const randomId = Math.floor(Math.random() * 9000000000) + 1000000000;
                            setLastScannedBarcode(`BAR-${randomId}`);
                            triggerAuditorySpeech(`Scanned new unit barcode sequence BAR ${randomId}. Sync complete.`);
                          }}
                          className="col-span-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-black font-bold uppercase text-[8px] tracking-widest rounded transition-colors cursor-pointer border-none text-center focus:outline-none"
                        >
                          Trigger Laser
                        </button>
                      </div>

                    </div>

                    {/* Handheld Terminal active status triggers */}
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      <button 
                        onClick={() => setHighContrastMode(!highContrastMode)}
                        className="p-1.5 border border-zinc-800 font-mono text-[7px] font-bold text-zinc-400 uppercase tracking-widest rounded bg-transparent hover:bg-zinc-800 cursor-pointer focus:outline-none"
                      >
                        {highContrastMode ? "LED: HIGH_HIFI CON" : "LED: COLD STATE"}
                      </button>
                      <button 
                        onClick={() => triggerAuditorySpeech("Offline inventory audited safely at aisle 4 shelf B")}
                        className="p-1.5 border border-zinc-800 font-mono text-[7px] font-bold text-zinc-400 uppercase tracking-widest rounded bg-transparent hover:bg-zinc-800 cursor-pointer focus:outline-none"
                      >
                        Simulate Audio TTS
                      </button>
                      <button 
                        onClick={() => setInventoryGridItems([
                          { id: "01", name: "Heavy M16 Steel Bolts", qty: 284, loc: "Aisle 4 / Shelf B" },
                          { id: "02", name: "Copper Hydraulic Coils", qty: 45, loc: "Aisle 2 / Shelf C" },
                          { id: "03", name: "Neoprene Gaskets 10in", qty: 112, loc: "Aisle 1 / Shelf A" },
                          { id: "04", name: "High-Tensile Cable Ties", qty: 730, loc: "Aisle 8 / Shelf F" }
                        ])}
                        className="p-1.5 border border-zinc-800 font-mono text-[7px] font-bold text-zinc-400 uppercase tracking-widest rounded bg-transparent hover:bg-zinc-800 cursor-pointer focus:outline-none"
                      >
                        Reset Grid Counts
                      </button>
                    </div>

                  </div>
                </div>

                {/* Right Columns - Details specifications */}
                <div className="lg:col-span-4 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-orange-500/10 border border-orange-500/30 text-[#f97316] text-[9px] font-mono uppercase tracking-widest font-bold mb-3">
                      🏆 Protothon 2026 Submission
                    </div>
                    <span className="text-xs uppercase font-mono tracking-widest text-[#f97316] block font-semibold mb-2">EquipScan UI Interface Spec</span>
                    <h3 className="font-serif text-3xl text-[var(--text)] leading-tight">Glade-Free High Contrast Depot Audits</h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed mt-4">
                      Warehouse operators scanning in dark, cold storage bays or high-glare freight yards require immediate feedback loops. Designed as an entry for the <strong>Protothon 2026</strong> prototyping hackathon, EquipScan’s terminal interface centers ultra-high-contrast bin grids that can be audited using single-tap gestures or laser barcode sweeps.
                    </p>
                  </div>

                  {/* Status speech synthesis tracking console */}
                  <div className="border border-[var(--border)] bg-[var(--bg3)] p-4 rounded text-xs">
                    <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-[var(--text)] block mb-2.5">📋 Handheld Auditory TTS Output logs</span>
                    <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
                      {scanStatusLogs.map((log, idx) => (
                        <div key={idx} className="font-mono text-[8px] p-2 bg-[var(--bg)] border border-[var(--border)] rounded text-[var(--muted)] leading-tight truncate">
                          &rsaquo; {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}


// ==========================================
// FILE: Cursor.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable custom cursor for devices that support accurate hover/pointer inputs
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (mediaQuery.matches) {
      setEnabled(true);
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    // Ring trailing animation
    let animId: number;
    const animateRing = () => {
      const rx = ringCoords.current.x + (mouseCoords.current.x - ringCoords.current.x) * 0.12;
      const ry = ringCoords.current.y + (mouseCoords.current.y - ringCoords.current.y) * 0.12;
      ringCoords.current = { x: rx, y: ry };

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0)`;
      }
      animId = requestAnimationFrame(animateRing);
    };

    animId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Tiny solid cursor center dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          backgroundColor: 'var(--accent)',
          willChange: 'transform',
        }}
      />
      {/* Outer lazy matching ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9998] mix-blend-difference transition-all duration-150"
        style={{
          borderColor: 'rgba(32,145,145,0.4)',
          willChange: 'transform',
        }}
      />
    </>
  );
}


// ==========================================
// FILE: BgDoodles.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface BgWordState {
  text: string;
  left: number;
  top: number;
  size: number;
  weight: number;
  opacity: number;
  rotation: number;
  isSerif: boolean;
  driftX: number;
  driftY: number;
  periodX: number;
  periodY: number;
  phaseX: number;
  phaseY: number;
}

function BgDoodles() {
  const [items, setItems] = useState<BgWordState[]>([]);

  useEffect(() => {
    // We can use a grid layout with noise (column & row indexes) to ensure words NEVER overlap
    const cols = 5;
    const rows = 6;
    const tempItems: BgWordState[] = [];

    let wordIdx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (wordIdx >= BG_WORDS.length) break;
        const info = BG_WORDS[wordIdx];

        // Grid cell base positions plus some randomized offsets to avoid grid stiffness
        const baseLeft = (c / cols) * 100 + 3; // 3% to 83%
        const baseTop = (r / rows) * 100 + 4;  // 4% to 87%

        // Seeded random noise offsets (not exceeding cell size)
        const randXStr = Math.sin(wordIdx * 11.2);
        const randYStr = Math.cos(wordIdx * 14.5);
        const offsetX = randXStr * (80 / cols); // scale noise
        const offsetY = randYStr * (80 / rows); // scale noise

        const finalLeft = Math.max(2, Math.min(88, baseLeft + offsetX));
        const finalTop = Math.max(2, Math.min(94, baseTop + offsetY));

        // Multiples of 90 only for background word doodles
        const rotOptions = [0, 90, 180, 270, -90];
        const rotHash = Math.abs(Math.floor(Math.sin(wordIdx * 4.3) * 10));
        const rot = rotOptions[rotHash % rotOptions.length];
        const isSerif = info.weight >= 500;

        tempItems.push({
          text: info.w,
          left: finalLeft,
          top: finalTop,
          size: info.size * 0.85, // slightly scale down for background
          weight: info.weight,
          opacity: info.opacity * 0.9,
          rotation: rot,
          isSerif,
          driftX: 8 + Math.abs(Math.sin(wordIdx * 2.1)) * 12, // 8-20px
          driftY: 8 + Math.abs(Math.cos(wordIdx * 3.3)) * 12, // 8-20px
          periodX: 7000 + Math.abs(Math.sin(wordIdx)) * 10000, // 7s to 17s
          periodY: 8000 + Math.abs(Math.cos(wordIdx)) * 10000, // 8s to 18s
          phaseX: Math.sin(wordIdx * 1.5) * Math.PI,
          phaseY: Math.cos(wordIdx * 2.5) * Math.PI
        });

        wordIdx++;
      }
    }

    setItems(tempItems);
  }, []);

  // Update animated states using requestAnimationFrame for super lightweight CPU usage
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animId: number;
    const tick = (timestamp: number) => {
      setTime(timestamp);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {items.map((it, idx) => {
        // compute micro offsets
        const dx = Math.sin((time / it.periodX) * Math.PI * 2 + it.phaseX) * it.driftX;
        const dy = Math.cos((time / it.periodY) * Math.PI * 2 + it.phaseY) * it.driftY;

        return (
          <span
            key={idx}
            className="absolute transition-colors duration-500 font-sans"
            style={{
              left: `${it.left}%`,
              top: `${it.top}%`,
              fontSize: `${it.size}rem`,
              fontWeight: it.weight,
              opacity: it.opacity,
              fontFamily: it.isSerif ? "'Instrument Serif', serif" : "'Plus Jakarta Sans', sans-serif",
              letterSpacing: it.weight < 400 ? '0.04em' : 'initial',
              transform: `rotate(${it.rotation}deg) translate(${dx}px, ${dy}px)`,
              color: 'var(--text)',
              willChange: 'transform',
            }}
          >
            {it.text}
          </span>
        );
      })}
    </div>
  );
}


// ==========================================
// FILE: WordDoodle.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface PlacedWord {
  id: string;
  text: string;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  size: number; // rem
  weight: number;
  rotation: number; // degrees
  color: string;
  isFiller?: boolean;
}

interface WordDoodleProps {
  onSelectProject?: (id: string) => void;
  isBackground?: boolean;
}

// Exactly 10 large words representing major concepts and case studies
const PRIMARY_WORDS = [
  { text: 'PortCall', size: 3.4, weight: 800, color: 'var(--text)' },
  { text: 'Bloom-Folia', size: 3.2, weight: 700, color: 'var(--accent2)' },
  { text: 'Flux-System', size: 3.1, weight: 800, color: 'var(--text)' },
  { text: 'Swiss-Grids', size: 3.0, weight: 700, color: 'var(--accent)' },
  { text: 'Kora-Sonic', size: 2.8, weight: 650, color: 'var(--accent2)' },
  { text: 'Canteen-Load', size: 2.7, weight: 700, color: 'var(--text)' },
  { text: 'Compress-1KB', size: 2.6, weight: 600, color: 'var(--accent)' },
  { text: 'User-Pathway', size: 2.5, weight: 700, color: 'var(--text)' },
  { text: 'Data-Sparsity', size: 2.4, weight: 600, color: 'var(--accent2)' },
  { text: 'Acoustic-Res', size: 2.3, weight: 650, color: 'var(--text)' }
];

const SECONDARY_WORDS = [
  'Clarity', 'Systems', 'Iterate', 'Craft', 'Insight', 'Delight', 
  'Meaning', 'Context', 'Visuals', 'Balance', 'Humility', 'Honesty',
  'Experiment', 'Flow', 'Prototype', 'Story', 'Impact', 'Explore', 'Purpose', 'Accessibility'
];

const FILLER_KEYWORDS = [
  '✦', '⚹', '╱╱', '[0,1]', '[0,0]', '[1,0]', '[y,x]', '✦_node', '⚹_star', 
  '◆', '▲', '●', '★', '→', '╱╱_sys', '✦_grid', '⚹_ctrl', '◆_pixel', 'b.des', 'nid', 'ux/ui', 'vector', '35mm', 'focal', 'film', 'grid-post', 
  'swiss-type', 'kerning', 'scale-ratio', 'depth-val', 'ratio-sys', 'WCAG-AA', '1kb-limit', 'cache-db', 
  'burst-msg', 'queue-buf', 'fluid-spring', 'spring-ease', '//_node', '++_val', '[0,1]_pos', '✦_node', 
  '⚹_star', '◆_dim', '▲_del', '●_sel', '★_fav', '→_link', 'M_REF_01', 'canvas_id', 'padd_val', 'margin_pos',
  'bezier', 'cubic', 'ease-in-out', 'pointer', 'absolute', 'relative',
  'coord_x', 'coord_y', 'val_z', 'px_04', 'px_08', 'rem_1.2', 'font-sans',
  'line-12', 'w-100', 'h-100', 'z-index', 'scale-x', 'origin-y', 'opt_99',
  'rgba_05', 'hex_ff', 'hex_0e', 'db_sync', 'offline_t', 'buffer_q', 'burst_sz',
  'soy_ink', 'AA_scale', 'golden_ratio', 'baseline_gr', 'post_x',
  'zurich_ch', 'acoustic_hz', 'res_432', 'lossless_24', 'bottleneck_min', 'delay_sec'
];

// Mapping words to their respective project URL/Case Study
const WORD_TO_PROJECT: Record<string, string> = {
  'portcall': 'portcall',
  'compress-1kb': 'portcall',
  'data-sparsity': 'portcall',
  'bloom-folia': 'bloom',
  'flux-system': 'flux',
  'swiss-grids': 'grid-studies',
  'kora-sonic': 'kora',
  'acoustic-res': 'kora',
  'canteen-load': 'canteen'
};

function WordDoodle({ onSelectProject, isBackground = false }: WordDoodleProps) {
  const [placedWords, setPlacedWords] = useState<PlacedWord[]>([]);
  const [layoutMode, setLayoutMode] = useState<'creative' | 'grid'>('creative');
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor window scroll to shift blue-to-purple gradients
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to approximate word bounds (percentage coordinates) to prevent collision overlap
  const getWordBox = (x: number, y: number, text: string, size: number, rotation: number) => {
    const isVert = Math.abs(rotation) === 90;
    // 1rem represents approximately 1.2% width and 2.4% height. Let's map word bounds:
    const charWidthPct = size * 0.95; 
    const charHeightPct = size * 2.8;

    let width = text.length * charWidthPct;
    let height = charHeightPct;

    if (isVert) {
      const temp = width;
      width = height;
      height = temp;
    }

    return {
      x1: x - width / 2,
      y1: y - height / 2,
      x2: x + width / 2,
      y2: y + height / 2,
    };
  };

  const calculateDenseLayout = (mode: 'creative' | 'grid') => {
    const placed: PlacedWord[] = [];
    
    // Seeded random to ensure stable layout loading
    let seed = 145;
    const rand = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    // Prepare lists of all candidate words
    const candidates: { text: string; size: number; weight: number; isFiller: boolean; color: string }[] = [];

    // 1. Primary words
    PRIMARY_WORDS.forEach((pw) => {
      candidates.push({
        text: pw.text,
        size: pw.size * (mode === 'grid' ? 0.72 : 0.88),
        weight: pw.weight,
        isFiller: false,
        color: pw.color
      });
    });

    // 2. Secondary words
    SECONDARY_WORDS.forEach((sw) => {
      candidates.push({
        text: sw,
        size: (1.2 + rand() * 0.25) * (mode === 'grid' ? 0.75 : 0.95),
        weight: 500,
        isFiller: false,
        color: 'var(--text)'
      });
    });

    // 3. Filler keywords to reach optimal 85% visual packing density
    FILLER_KEYWORDS.forEach((fw) => {
      candidates.push({
        text: fw,
        size: (0.78 + rand() * 0.22) * (mode === 'grid' ? 0.8 : 0.95),
        weight: 300,
        isFiller: true,
        color: rand() < 0.35 ? 'rgba(32,145,145,0.4)' : 'var(--muted)'
      });
    });

    // We align to a cleaner, denser grid in grid alignment mode, and pack coordinates carefully.
    const tryPlaceWord = (text: string, size: number, weight: number, isFiller: boolean, color: string) => {
      let attempts = 0;
      const maxAttempts = mode === 'grid' ? 120 : 60;

      while (attempts < maxAttempts) {
        let x = 0;
        let y = 0;
        let rotation = 0;

        if (mode === 'grid') {
          // Swiss grid point alignment (8x6 clean nodes)
          const gridCols = 8;
          const gridRows = 6;
          const colIdx = Math.floor(rand() * gridCols);
          const rowIdx = Math.floor(rand() * gridRows);
          
          x = 8 + (colIdx / Math.max(1, gridCols - 1)) * 84;
          y = 8 + (rowIdx / Math.max(1, gridRows - 1)) * 84;
          rotation = 0; // Strictly horizontal for grid alignment symmetry
        } else {
          // Free scatter
          x = 6 + rand() * 88;
          y = 6 + rand() * 88;
          const allowedAngles = [0, 90, -90];
          rotation = allowedAngles[Math.floor(rand() * allowedAngles.length)];
        }

        const candidateBox = getWordBox(x, y, text, size, rotation);

        // Keep inside viewport with boundary padding
        if (
          candidateBox.x1 < 1.5 || 
          candidateBox.x2 > 98.5 || 
          candidateBox.y1 < 1.5 || 
          candidateBox.y2 > 98.5
        ) {
          attempts++;
          continue;
        }

        // Collision checking against all already placed words
        let hasOverlap = false;
        for (const pw of placed) {
          const placedBox = getWordBox(pw.x, pw.y, pw.text, pw.size, pw.rotation);
          // Standard AABB collision overlap check with tight minimal gap margin of 0.6%
          const gap = 0.6;
          if (!(
            candidateBox.x2 + gap < placedBox.x1 ||
            candidateBox.x1 - gap > placedBox.x2 ||
            candidateBox.y2 + gap < placedBox.y1 ||
            candidateBox.y1 - gap > placedBox.y2
          )) {
            hasOverlap = true;
            break;
          }
        }

        if (!hasOverlap) {
          placed.push({
            id: `${isFiller ? 'f' : 'p'}-${placed.length}-${Date.now()}`,
            text,
            x,
            y,
            size,
            weight,
            rotation,
            color,
            isFiller
          });
          return true;
        }
        attempts++;
      }
      return false;
    };

    // Calculate maximum word allocation based on 85% capacity targets
    const targetCount = isBackground ? 48 : 62;
    let placedCount = 0;

    for (const cand of candidates) {
      if (placedCount >= targetCount) break;
      const success = tryPlaceWord(cand.text, cand.size, cand.weight, cand.isFiller, cand.color);
      if (success) {
        placedCount++;
      }
    }

    setPlacedWords(placed);
  };

  useEffect(() => {
    calculateDenseLayout(layoutMode);
  }, []);

  const handleShuffle = () => {
    calculateDenseLayout('creative');
    setLayoutMode('creative');
  };

  const handleAlign = () => {
    calculateDenseLayout('grid');
    setLayoutMode('grid');
  };

  // Navigates directly to the matched case study page when click/tapped
  const handleWordClick = (text: string) => {
    const textLower = text.toLowerCase();
    
    // Find matching case study
    let targetProjId = '';
    for (const [kw, pid] of Object.entries(WORD_TO_PROJECT)) {
      if (textLower.includes(kw) || kw.includes(textLower)) {
        targetProjId = pid;
        break;
      }
    }

    // Default to PortCall or matching standard fallback
    if (!targetProjId) {
      const candidates = ['portcall', 'bloom', 'flux', 'grid-studies', 'kora', 'canteen'];
      // Deterministic based on word characters
      const codeSum = textLower.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
      targetProjId = candidates[codeSum % candidates.length];
    }

    if (onSelectProject) {
      onSelectProject(targetProjId);
    }
  };

  // Tracking intervals between actions to record custom tap double click
  const lastClickRef = useRef<{ [id: string]: number }>({});
  const handleWordInteract = (pwId: string, text: string) => {
    const now = Date.now();
    const lastClick = lastClickRef.current[pwId] || 0;
    if (now - lastClick < 450) {
      handleWordClick(text);
      delete lastClickRef.current[pwId];
    } else {
      lastClickRef.current[pwId] = now;
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {isBackground ? (
        <div 
          ref={containerRef} 
          className="fixed inset-0 w-full h-screen overflow-hidden select-none pointer-events-none z-0"
        >
          {/* Subtle design guidelines background */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.15]">
            <div className="w-full h-full" style={{
              backgroundImage: 'radial-gradient(var(--text) 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Dense Placed Words */}
          {placedWords.map((pw) => {
            const gradAngle = 135 + scrollProgress * 0.45;
            const stop1 = 15 - scrollProgress * 0.35;
            const stop2 = 120 - scrollProgress * 0.35;

            // Simple hash value to generate out-of-phase slow movement for each word
            const wordHash = pw.text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
            const durationX = 35 + (wordHash % 30);
            const durationY = 40 + ((wordHash * 3) % 35);
            const floatXRange = 15 + (wordHash % 15);
            const floatYRange = 12 + ((wordHash * 2) % 12);

            return (
              <motion.div
                key={pw.id}
                drag
                dragConstraints={containerRef}
                dragElastic={0.12}
                dragMomentum={true}
                onTap={() => handleWordInteract(pw.id, pw.text)}
                className="absolute flex items-center justify-center cursor-pointer font-sans pointer-events-auto"
                style={{
                  left: `${pw.x}%`,
                  top: `${pw.y}%`,
                  originX: '50%',
                  originY: '50%',
                  zIndex: pw.weight >= 700 ? 5 : 2,
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  x: [0, floatXRange, -floatXRange, floatXRange / 2, -floatXRange / 2, 0],
                  y: [0, -floatYRange, floatYRange, -floatYRange / 2, floatYRange / 2, 0],
                  transition: {
                    x: {
                      repeat: Infinity,
                      duration: durationX,
                      ease: 'easeInOut'
                    },
                    y: {
                      repeat: Infinity,
                      duration: durationY,
                      ease: 'easeInOut'
                    },
                    opacity: { duration: 0.8 }
                  }
                }}
                whileHover={{ 
                  scale: 1.18, 
                  zIndex: 30
                }}
                whileDrag={{ 
                  scale: 1.3, 
                  zIndex: 50 
                }}
              >
                <span
                  className="select-none active:scale-95 transition-transform"
                  style={{
                    fontSize: `${pw.size * 1.15}rem`,
                    fontWeight: pw.weight,
                    backgroundImage: `linear-gradient(${gradAngle}deg, var(--accent) ${stop1}%, var(--accent2) ${stop2}%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    color: 'transparent',
                    opacity: pw.isFiller ? 0.04 : 0.08,
                    writingMode: Math.abs(pw.rotation) === 90 ? 'vertical-lr' : 'horizontal-tb',
                    fontFamily: pw.weight >= 650 ? "'Instrument Serif', serif" : "'Plus Jakarta Sans', sans-serif",
                    whiteSpace: 'nowrap'
                  }}
                >
                  {pw.text}
                </span>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Doodle interactive container */}
          <div 
            ref={containerRef} 
            className="relative w-full h-[360px] md:h-[420px] overflow-hidden border border-[var(--border)] bg-[var(--bg3)] select-none rounded p-4 shadow-inner"
          >
            {/* Helper guide badge */}
            <div className="absolute top-3 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bg)] border border-[var(--border)] rounded text-[8px] font-mono tracking-widest text-[var(--accent)] opacity-85 backdrop-blur-sm pointer-events-none uppercase">
              <Sparkles size={10} className="text-[var(--accent2)]" />
              <span>Interactive Play: Double-click words to embark, Drag to sculpt</span>
            </div>

            {/* Blueprint guidelines for architectural feel */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
              <div className="w-full h-full" style={{
                backgroundImage: 'radial-gradient(var(--text) 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }} />
            </div>

            {/* Dense Placed Words */}
            {placedWords.map((pw) => {
              const gradAngle = 135 + scrollProgress * 0.45;
              const stop1 = 15 - scrollProgress * 0.35;
              const stop2 = 120 - scrollProgress * 0.35;

              return (
                <motion.div
                  key={pw.id}
                  drag
                  dragConstraints={containerRef}
                  dragElastic={0.15}
                  dragMomentum={true}
                  onTap={() => handleWordInteract(pw.id, pw.text)}
                  className="absolute flex items-center justify-center cursor-pointer font-sans"
                  style={{
                    left: `${pw.x}%`,
                    top: `${pw.y}%`,
                    originX: '50%',
                    originY: '50%',
                    zIndex: pw.weight >= 700 ? 5 : 2,
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    transition: { type: 'spring', stiffness: 200, damping: 25 }
                  }}
                  whileHover={{ 
                    scale: 1.22, 
                    zIndex: 30
                  }}
                  whileDrag={{ 
                    scale: 1.35, 
                    zIndex: 50 
                  }}
                >
                  <span
                    className="select-none active:scale-95 transition-transform"
                    style={{
                      fontSize: `${pw.size}rem`,
                      fontWeight: pw.weight,
                      backgroundImage: `linear-gradient(${gradAngle}deg, var(--accent) ${stop1}%, var(--accent2) ${stop2}%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      color: 'transparent',
                      opacity: pw.isFiller ? 0.35 : 1.0,
                      writingMode: Math.abs(pw.rotation) === 90 ? 'vertical-lr' : 'horizontal-tb',
                      fontFamily: pw.weight >= 650 ? "'Instrument Serif', serif" : "'Plus Jakarta Sans', sans-serif",
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {pw.text}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Adjuster panel controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-3 border border-[var(--border)] bg-[var(--bg2)] rounded">
            <div className="flex items-center gap-2">
              <Sliders size={12} className="text-[var(--accent)]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
                Word Canvas Controls
              </span>
            </div>

            <div className="flex items-center gap-2 font-sans">
              <button
                onClick={handleShuffle}
                className={`px-3 py-1.5 border flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-mono transition-all rounded cursor-pointer ${
                  layoutMode === 'creative' 
                    ? 'bg-[var(--accent)] text-[var(--nav-bg)] border-[var(--accent)]' 
                    : 'bg-transparent border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)]'
                }`}
                title="Dense scatter with random angles"
              >
                <Shuffle size={10} />
                <span>Scatter</span>
              </button>
              
              <button
                onClick={handleAlign}
                className={`px-3 py-1.5 border flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-mono transition-all rounded cursor-pointer ${
                  layoutMode === 'grid' 
                    ? 'bg-[var(--accent)] text-[var(--nav-bg)] border-[var(--accent)]' 
                    : 'bg-transparent border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)]'
                }`}
                title="Modern alignment layout design grid"
              >
                <LayoutGrid size={10} />
                <span>Align Grid</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}


// ==========================================
// FILE: Navbar.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface NavbarProps {
  currentPage: string;
  isDark: boolean;
  onNavigate: (page: string) => void;
  onToggleTheme: () => void;
}

function Navbar({ currentPage, isDark, onNavigate, onToggleTheme }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-5 bg-[var(--nav-bg)] border-b border-[var(--border)] backdrop-blur-md transition-all duration-300">
      
      {/* Brand logo */}
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center gap-3 font-serif text-lg tracking-wide text-[var(--text)] hover:opacity-85 transition-opacity duration-200 focus:outline-none cursor-pointer"
      >
        {/* Custom procedural design student vector logo representing geometry & scale (AG initials inside coordinates) */}
        <div className="w-8 h-8 relative flex items-center justify-center border border-[var(--border)] bg-[var(--bg3)] overflow-hidden">
          <svg className="w-full h-full p-1 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 12V20H12" strokeDasharray="2 1" />
            <path d="M20 12V4H12" />
            <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.1" />
            <path d="M8 8L16 16" strokeWidth="1" />
          </svg>
        </div>
        <span className="font-serif italic font-medium">Anishka Gupta</span>
      </button>

      {/* Nav links */}
      <ul className="hidden md:flex items-center gap-10">
        {['home', 'work', 'about', 'contact'].map((page) => (
          <li key={page}>
            <button
              onClick={() => onNavigate(page)}
              className={`text-xs uppercase tracking-widest font-sans transition-colors duration-200 cursor-pointer focus:outline-none ${
                currentPage === page 
                  ? 'text-[var(--text)] font-semibold border-b border-[var(--accent)] pb-1' 
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          className="flex items-center gap-2 bg-[var(--toggle-bg)] border border-[var(--toggle-border)] rounded-full px-3 py-1.5 hover:border-[var(--accent)] transition-all duration-300 cursor-pointer text-[var(--muted)] hover:text-[var(--text)]"
          aria-label="Toggle visual theme"
        >
          {isDark ? (
            <>
              <Sun size={13} className="text-[var(--accent)] animate-spin-slow" />
              <span className="text-[10px] uppercase font-mono tracking-widest hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon size={13} className="text-[var(--accent)]" />
              <span className="text-[10px] uppercase font-mono tracking-widest hidden sm:inline">Dark</span>
            </>
          )}
        </button>

        {/* CTA Button */}
        <button
          onClick={() => onNavigate('contact')}
          className="group flex items-center gap-1 text-[11px] font-sans font-medium uppercase tracking-widest px-4 py-2 border border-[var(--border)] hover:border-[var(--accent)] bg-transparent text-[var(--text)] hover:bg-[rgba(32,145,145,0.08)] transition-all duration-300 cursor-pointer"
        >
          <span>Let's Talk</span>
          <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </nav>
  );
}


// ==========================================
// FILE: HomeView.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface HomeViewProps {
  onNavigate: (page: string) => void;
  onSelectProject: (id: string) => void;
}

function ScrollKinematicsSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0.15, scale: 0.93, y: 55 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ type: 'spring', stiffness: 75, damping: 20, mass: 1.1 }}
      className={`relative z-10 w-full overflow-hidden ${className}`}
    >
      {children}
    </motion.section>
  );
}

function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
  // Pull a subset of featured projects
  const featured = PROJECTS.slice(0, 3);
  const mainProj = featured.find(p => p.id === 'portcall');
  const otherProjs = featured.filter(p => p.id !== 'portcall');

  // Profile hover-reveal status
  const [isProfileHovered, setIsProfileHovered] = useState(false);

  return (
    <div className="w-full relative min-h-screen bg-[var(--bg)]">
      
      {/* Immersive Floating Background WordDoodle */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden select-none">
        <WordDoodle isBackground={true} onSelectProject={onSelectProject} />
      </div>

      {/* Main page content wrapped with relative layout to float over the background */}
      <div className="relative z-10 w-full pt-[72px] pointer-events-auto">

        {/* ────────────────── 1. HERO SECTION ────────────────── */}
        <ScrollKinematicsSection className="snap-start snap-always relative min-h-[85vh] flex items-center px-6 py-12 md:px-16 md:py-20">
          
          {/* Parallax coordinate lines drifting subtly */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
            <div className="w-full h-full" style={{
              backgroundImage: 'radial-gradient(var(--text) 1.5px, transparent 1.5px)',
              backgroundSize: '32px 32px'
            }} />
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            <div className="flex flex-col items-start bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-8 md:p-10 rounded shadow-2xl relative z-10 w-full hover:border-[var(--accent)] transition-all duration-300">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--border)] bg-[var(--card)]/40 backdrop-blur-sm text-[10px] uppercase font-mono tracking-widest text-[var(--accent)] mb-6 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[var(--accent2)] animate-pulse" />
                <span>Internship Openings · Summer 2026</span>
              </div>

              {/* Easily readable typography headings */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-5.5xl text-[var(--text)] leading-[1.12] tracking-tight mb-6">
                Designing <br className="hidden md:inline" />
                highly legible digital systems <br />
                with <span className="font-serif italic text-[var(--accent)]">clarity</span> & <span className="font-serif italic text-[var(--accent2)] font-light">purpose</span>.
              </h1>

              <p className="font-sans text-xs md:text-sm text-[var(--muted)] max-w-[44ch] leading-relaxed mb-8">
                First-year design scholar at the National Institute of Design cultivating un-cluttered digital interfaces through grid discipline and structural honesty.
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <button 
                  onClick={() => onNavigate('work')}
                  className="group flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold px-6 py-3.5 bg-[var(--accent)] text-[var(--nav-bg)] hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Explore Work</span>
                  <MoveRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </button>
                
                <button 
                  onClick={() => onNavigate('about')}
                  className="text-xs uppercase tracking-widest font-sans font-semibold px-6 py-3.5 border border-[var(--border)] hover:border-[var(--accent)] bg-transparent text-[var(--text)] hover:bg-[rgba(32,145,145,0.04)] transition-all duration-300 cursor-pointer"
                >
                  Story
                </button>
              </div>
            </div>

            {/* Elegant glass card mockup displaying NID schematic layout values */}
            <div className="border border-[var(--border)] bg-[var(--card)]/30 backdrop-blur-md p-8 rounded-sm relative overflow-hidden flex flex-col justify-between h-[360px] md:h-[420px] shadow-2xl">
              <div className="flex justify-between font-mono text-[9px] text-[var(--muted)]">
                <span>DESIGN_CANVAS // MODEL_01</span>
                <span>SCALE: FLUID_AUTO</span>
              </div>

              <div className="relative my-auto flex flex-col items-center justify-center p-6 text-center">
                {/* Elegant central vector graphic representational element */}
                <div className="w-24 h-24 border border-[var(--border)] relative flex items-center justify-center rounded bg-[var(--card)]/40 backdrop-blur-sm shadow-xl">
                  <svg className="w-16 h-16 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="9" strokeDasharray="3 3"/>
                    <line x1="12" y1="3" x2="12" y2="21" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <circle cx="12" cy="12" r="3" fill="var(--accent2)" className="opacity-75 animate-ping" />
                    <circle cx="12" cy="12" r="1.5" fill="var(--accent2)" />
                  </svg>
                  <div className="absolute -top-1.5 -left-1.5 font-mono text-[7px] text-[var(--muted)]">[0,0]</div>
                  <div className="absolute -bottom-1.5 -right-1.5 font-mono text-[7px] text-[var(--muted)]">[100,100]</div>
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--text)] mt-6 mb-1">
                  Visual Balance & Order //
                </h3>
                <p className="text-[10px] font-mono text-[var(--muted)] tracking-wide uppercase">
                  National Institute of Design
                </p>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-[var(--muted)] uppercase tracking-widest">
                <span>Interactive background active</span>
                <span className="flex items-center gap-1 text-[var(--accent2)]">
                  ● LIVE SCROLL CALIBRATION
                </span>
              </div>
            </div>

          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── 1.5. INTERACTIVE SANDBOX SECTION (CONCEPT PLAYGROUND) ────────────────── */}
        <ScrollKinematicsSection className="px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-4 flex flex-col justify-between h-auto lg:h-[450px] bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-8 rounded shadow-2xl">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
                    <span className="w-1.5 h-[1px] bg-[var(--accent)]" />
                    <span>Interactive Workspace Sandbox</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-3.5xl font-medium text-[var(--text)] mb-4">
                    Concept Sculpting
                  </h2>
                  <p className="text-xs text-[var(--muted)] leading-relaxed mb-6">
                    A multi-layered design sandbox built on a dense packing slot algorithm. Grab, slide, and rearrange blocks using rapid spring-elastic alignment controls. All keywords represent core portfolio modules.
                  </p>
                </div>

                <div className="space-y-3 font-mono text-[9px] text-[var(--muted)] uppercase border-t border-[var(--border)] pt-4 mt-6">
                  <div className="flex justify-between">
                    <span>Direct Drag Support:</span>
                    <span className="text-[var(--accent)]">Kinetic Spring</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Packing Density:</span>
                    <span className="text-[var(--accent2)]">100% Zero-Gap</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-6 rounded shadow-2xl flex flex-col">
                <WordDoodle onSelectProject={onSelectProject} />
              </div>

            </div>
          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── 2. FEATURED PROJECTS ────────────────── */}
        <ScrollKinematicsSection className="px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-transparent">
          <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
                  <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                  <span>Selected Works</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4.5xl font-medium text-[var(--text)]">
                  Featured Case Studies
                </h2>
              </div>
              <button 
                onClick={() => onNavigate('work')}
                className="group flex items-center gap-1.5 text-xs uppercase tracking-widest font-sans font-bold text-[var(--muted)] hover:text-[var(--text)] mt-4 md:mt-0 transition-colors duration-200 cursor-pointer"
              >
                <span>Explore All</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Big Column - PortCall (Case Study) */}
              {mainProj && (
                <div 
                  onClick={() => onSelectProject(mainProj.id)}
                  className="lg:col-span-7 group bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] overflow-hidden cursor-pointer hover:border-[var(--accent)] hover:bg-[var(--card)]/60 transition-all duration-300 shadow-2xl flex flex-col justify-between"
                >
                  {/* PortCall Procedural Low-bandwidth Interface Artwork */}
                  <div className="w-full h-[280px] md:h-[340px] bg-[var(--bg2)]/10 border-b border-[var(--border)] overflow-hidden flex flex-col items-center justify-center p-6 relative">
                    
                    {/* Floating vector wireframe illustrating connection state */}
                    <div className="relative w-full max-w-[290px] bg-[var(--card)]/40 backdrop-blur-sm border border-[var(--border)] rounded shadow-2xl p-4 font-mono text-[9px]">
                      <div className="flex justify-between items-center border-b border-[var(--border)] pb-2 mb-2 text-[var(--muted)]">
                        <span className="flex items-center gap-1">
                          <Ship size={11} className="text-[var(--accent)]" />
                          PORTCALL_MOBILE
                        </span>
                        <span className="text-[var(--accent2)]">● BUFFER_ST_OK (1KB/s)</span>
                      </div>
                      {/* Simulated low data dashboard card */}
                      <div className="space-y-2">
                        <div className="border border-[var(--border)] p-2 bg-[var(--card)]/40 rounded-sm">
                          <div className="text-[8px] text-[var(--accent)] font-semibold mb-1">QUEUED STRING</div>
                          <div className="text-[var(--text)] line-clamp-2">"Engines running steady. ETA Singapore 22:50."</div>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="border border-[var(--border)] p-1.5 bg-[var(--card)]/20 text-[8px]">
                            <span className="text-[var(--muted)]">SIZE:</span> 44 bytes
                          </div>
                          <div className="border border-[var(--border)] p-1.5 bg-[var(--card)]/20 text-[8px]">
                            <span className="text-[var(--accent2)]">GZIP:</span> active
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute inset-x-0 bottom-2 text-center text-[8px] font-mono text-[var(--muted)] tracking-widest">
                      CLICK TO EMBARK CASE STUDY
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <div className="flex gap-2 mb-3">
                      <span className="text-[8px] uppercase tracking-widest px-2 py-0.5 border border-[rgba(32,145,145,0.3)] text-[var(--accent)] rounded-sm">
                        UI/UX
                      </span>
                      <span className="text-[8px] uppercase tracking-widest px-2 py-0.5 border border-[var(--border)] text-[var(--muted)] rounded-sm">
                        Research
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200 mb-2">
                      {mainProj.title}
                    </h3>

                    <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                      A resilient communication interface designed for maritime workers under extreme low-bandwidth constraints.
                    </p>
                  </div>
                </div>
              )}

              {/* Right Stack Column - Bloom & Flux */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {otherProjs.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => onSelectProject(proj.id)}
                    className="group bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] overflow-hidden cursor-pointer hover:border-[var(--accent)] hover:bg-[var(--card)]/60 transition-all duration-300 shadow-2xl"
                  >
                    <div className="w-full h-[150px] border-b border-[var(--border)] p-4 flex items-center justify-center relative overflow-hidden bg-[var(--bg2)]/10">
                      {proj.id === 'bloom' ? (
                        /* Bloom botanical graphic vector artwork */
                        <div className="relative w-full h-full flex items-center justify-center bg-[rgba(197,90,63,0.04)]">
                          <svg className="w-12 h-12 text-[var(--accent2)] opacity-35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <circle cx="12" cy="12" r="10" strokeDasharray="1 2" />
                            <path d="M12 2C12 2 15 7 15 12C15 17 12 22 12 22C12 22 9 17 9 12C9 7 12 2 12 2Z" />
                          </svg>
                          <span className="font-serif italic text-[10px] absolute bottom-2 text-[var(--muted)]">Botanical Packaging Planner</span>
                        </div>
                      ) : (
                        /* Flux Habit Tracker redesign vector mockup */
                        <div className="relative w-full h-full flex items-center justify-center bg-[rgba(80,100,240,0.04)]">
                          <svg className="w-12 h-12 text-indigo-400 opacity-35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="4 2" />
                            <circle cx="12" cy="12" r="4" />
                          </svg>
                          <span className="font-sans text-[9px] uppercase tracking-wider absolute bottom-2 text-[var(--muted)]">Calm Progress HUD</span>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <span className="text-[8px] uppercase tracking-widest px-2 py-0.5 border border-[var(--border)] text-[var(--accent)] rounded-sm block w-fit mb-2">
                        {proj.tags[0]}
                      </span>

                      <h3 className="font-serif text-lg font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200">
                        {proj.title}
                      </h3>
                      <p className="text-[10px] text-[var(--muted)] mt-1">{proj.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── 3. CAPABILITIES (WHAT I DO) ────────────────── */}
        <ScrollKinematicsSection className="px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-transparent">
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              <div className="lg:col-span-4 lg:sticky lg:top-[125px] bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-6 md:p-8 rounded shadow-2xl">
                <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
                  <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                  <span>Capabilities</span>
                </div>
                <h2 className="font-serif text-3xl md:text-3.5xl font-medium text-[var(--text)] mb-4">
                  What I Do
                </h2>
                <p className="text-xs text-[var(--muted)] leading-relaxed mb-6">
                  Refining complex constraints into visual systems with high textual legibility and robust local prototypes.
                </p>
                <div className="w-10 h-10 flex items-center justify-center bg-[var(--card)]/30 backdrop-blur-sm border border-[var(--border)] text-[var(--accent)] rounded">
                  <Compass size={16} />
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS.map((sk) => (
                  <div 
                    key={sk.num} 
                    className="p-6 md:p-8 bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] flex flex-col justify-between min-h-[160px] rounded-sm hover:border-[var(--accent)] hover:bg-[var(--card)]/60 transition-all duration-300 shadow-xl"
                  >
                    <span className="text-[10px] font-mono text-[var(--accent)] mb-4">
                      {sk.num} // METHOD
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[var(--text)] mb-1">
                        {sk.name}
                      </h3>
                      <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                        {sk.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── 4. ABOUT PREVIEW ────────────────── */}
        <ScrollKinematicsSection className="px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-transparent">
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              {/* Left - Portrait vector illustration with haptic hover cross-fade */}
              <div
                onMouseEnter={() => setIsProfileHovered(true)}
                onMouseLeave={() => setIsProfileHovered(false)}
                className="w-full h-[320px] md:h-[380px] border border-[var(--border)] bg-[var(--card)]/55 backdrop-blur-md overflow-hidden p-6 flex items-center justify-center relative rounded cursor-pointer select-none focus:outline-none shadow-2xl hover:border-[var(--accent2)] transition-all duration-300"
              >
                <div className="relative w-full h-full border border-dashed border-[rgba(116,154,148,0.15)] flex items-center justify-center">
                  
                  <div className="absolute inset-x-0 top-1/2 border-t border-[var(--border)] opacity-30" />
                  <div className="absolute inset-y-0 left-1/2 border-l border-[var(--border)] opacity-30" />
                  
                  <AnimatePresence mode="wait">
                    {!isProfileHovered ? (
                      <motion.div
                        key="picture"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col items-center justify-center gap-3 relative z-10"
                      >
                        {/* Artistic Vector Portrait representation of her profile drawing */}
                        <div className="relative w-24 h-24 rounded-full border border-[var(--border)] bg-[var(--card)]/40 backdrop-blur-sm flex items-center justify-center shadow-lg">
                          <svg className="w-16 h-16 text-[var(--accent)]" viewBox="0 0 100 100" fill="none">
                            <path d="M30,35 C30,22 40,15 50,15 C60,15 70,22 70,35 C70,55 62,68 50,68 C38,68 30,55 30,35 Z" stroke="currentColor" strokeWidth="1" />
                            <circle cx="42" cy="38" r="6" stroke="currentColor" strokeWidth="1" />
                            <circle cx="58" cy="38" r="6" stroke="currentColor" strokeWidth="1" />
                            <path d="M48,38 L52,38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                            <path d="M30,30 C35,21 42,19 50,21 C58,19 65,21 70,30" stroke="currentColor" strokeWidth="1" />
                            <path d="M44,68 L44,78 L34,84" stroke="currentColor" strokeWidth="1" />
                            <path d="M56,68 L56,78 L66,84" stroke="currentColor" strokeWidth="1" />
                            <circle cx="50" cy="38" r="1.5" fill="var(--accent2)" />
                          </svg>
                          <div className="absolute -bottom-1 bg-[var(--bg)] border border-[var(--border)] px-1.5 py-0.5 text-[7px] font-mono rounded text-[var(--accent)] shadow-sm uppercase tracking-wider">
                            M_PIC // LOCK
                          </div>
                        </div>
                        <span className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)]">Hover to view affiliation</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="info"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="relative z-10 text-center flex flex-col items-center"
                      >
                        <div className="w-20 h-20 border-2 border-[var(--accent)] relative flex items-center justify-center mb-4 rounded-sm bg-[var(--card)]/40 backdrop-blur-sm">
                          <span className="font-serif text-3xl italic text-[var(--accent)] select-none">A</span>
                          <span className="absolute -top-1 -left-1 text-[7px] font-mono text-[var(--muted)]">[0,0]</span>
                          <span className="absolute -bottom-1 -right-1 text-[7px] font-mono text-[var(--muted)]">[1,1]</span>
                        </div>
                        <h4 className="font-serif text-xl font-medium text-[var(--text)]">Anishka Gupta</h4>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mt-1">
                          B.Des Student · NID
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right - Copywriting */}
              <div className="flex flex-col items-start bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-8 md:p-10 rounded shadow-2xl hover:border-[var(--accent2)] transition-all duration-300 w-full">
                <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
                  <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                  <span>Scholarship</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4.5xl font-medium text-[var(--text)] mb-5">
                  Designing with Humility
                </h2>
                <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed mb-6">
                  I believe that excellent design isn't loud or self-centered. It resides in quiet, invisible clarity — listening carefully to real problems and building honest, highly readable user interfaces.
                </p>
                
                <button 
                  onClick={() => onNavigate('about')}
                  className="group flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold px-6 py-3 border border-[var(--border)] hover:border-[var(--accent)] bg-transparent text-[var(--text)] hover:bg-[rgba(32,145,145,0.04)] transition-all duration-300 cursor-pointer rounded-sm"
                >
                  <span>Read Story</span>
                  <MoveRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── 5. CONTACT CTA ────────────────── */}
        <ScrollKinematicsSection className="px-6 py-20 md:py-28 bg-transparent text-center relative overflow-hidden">
          <div className="max-w-[620px] mx-auto bg-[var(--card)]/55 backdrop-blur-md border border-[var(--border)] p-10 md:p-12 rounded shadow-2xl relative z-10 flex flex-col items-center hover:border-[var(--accent)] transition-all duration-300">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--accent2)]/10 bg-[var(--accent2)]/5 text-[9px] uppercase font-mono tracking-widest text-[var(--accent2)] mb-6 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent2)] animate-pulse" />
              <span>Search Active</span>
            </div>

            <h2 className="font-serif text-3.5xl md:text-4.5xl text-[var(--text)] mb-4">
              Let's build something honest
            </h2>

            <p className="text-[11px] text-[var(--muted)] leading-relaxed mb-8 max-w-[42ch]">
              Seeking tough constraints and meaningful mentorship brackets. Send me a digital line!
            </p>

            <button 
              onClick={() => onNavigate('contact')}
              className="group flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-semibold px-8 py-3.5 bg-[var(--accent)] text-[var(--nav-bg)] hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg rounded-sm"
            >
              <span>Get in Touch</span>
              <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </ScrollKinematicsSection>

        {/* ────────────────── FOOTER ────────────────── */}
        <footer className="px-6 py-6 md:px-12 border-t border-[var(--border)] flex flex-wrap gap-4 items-center justify-between bg-[var(--card)]/30 backdrop-blur-md text-[10px] text-[var(--muted)] font-mono relative z-10">
          <div>ANISHKA GUPTA — PORTFOLIO '26</div>
          <div>© 2026 · CREATIVE & RESEARCH</div>
        </footer>

      </div>
    </div>
  );
}


// ==========================================
// FILE: WorkView.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface WorkViewProps {
  onSelectProject: (id: string) => void;
}

function WorkView({ onSelectProject }: WorkViewProps) {
  const [activeCat, setActiveCat] = useState<string>('all');

  const filterButtons = [
    { label: 'All', id: 'all' },
    { label: 'UI / UX', id: 'ui' },
    { label: 'Branding', id: 'branding' },
    { label: 'Visual', id: 'visual' },
    { label: 'Logo', id: 'logo' },
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeCat === 'all') return true;
    return proj.category === activeCat;
  });

  // Render a beautiful stylized mockup based on the project ID
  const renderProjectMockup = (projId: string) => {
    switch (projId) {
      case 'portcall':
        return (
          <div className="w-full h-full bg-[rgba(32,145,145,0.06)] flex items-center justify-center relative">
            <div className="w-11/12 max-w-[210px] bg-[var(--bg)] border border-[var(--border)] p-3 rounded font-mono text-[8px] text-[var(--muted)] space-y-2">
              <div className="flex justify-between items-center text-[7px] border-b border-[var(--border)] pb-1.5">
                <span>COM_LINK</span>
                <span className="text-[var(--accent)]">[ONLINE]</span>
              </div>
              <div className="bg-[var(--bg3)] p-1.5 border border-[var(--border)]">
                <span className="text-[var(--accent2)]">↳ STABLE_QUEUE:</span>
                <p className="text-[var(--text)] mt-1 font-sans text-[9px]">Check-in successful.</p>
              </div>
            </div>
            <div className="absolute inset-0 border-t border-[rgba(32,145,145,0.1)] pointer-events-none" />
          </div>
        );
      case 'bloom':
        return (
          <div className="w-full h-full bg-[rgba(197,90,63,0.06)] flex items-center justify-center relative">
            <svg className="w-12 h-12 text-[var(--accent2)] opacity-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 2L12 22M2 12H22M12 12C12 12 15 9 17 12C19 15 12 22 12 22C12 22 5 15 7 12C9 9 12 12 12 12Z" />
            </svg>
            <div className="absolute bottom-2 left-3 font-serif italic text-[10px] text-[var(--muted)]">BLOOM SKINCARE</div>
          </div>
        );
      case 'flux':
        return (
          <div className="w-full h-full bg-[rgba(80,100,240,0.06)] flex items-center justify-center relative">
            <div className="w-10/12 max-w-[190px] flex flex-col gap-2 p-3 border border-[var(--border)] bg-[var(--bg)]">
              <div className="flex justify-between text-[7px] font-mono">
                <span>HABIT: REFLECT</span>
                <span className="text-indigo-400">14 DAY STREAK</span>
              </div>
              <div className="h-2 bg-[var(--bg3)] rounded-full overflow-hidden">
                <div className="h-full w-[80%] bg-indigo-500" />
              </div>
              <div className="flex gap-1 justify-between">
                {[1, 2, 3, 4, 5, 6, 7].map(n => (
                  <div key={n} className={`w-3 h-3 rounded-full ${n <= 5 ? 'bg-indigo-400/20 border border-indigo-400' : 'bg-[var(--bg3)]'}`} />
                ))}
              </div>
            </div>
          </div>
        );
      case 'grid-studies':
        return (
          <div className="w-full h-full bg-[rgba(230,90,70,0.06)] flex items-center justify-center relative p-4">
            <div className="w-full h-full border border-[rgba(230,90,70,0.15)] flex flex-col justify-between p-3">
              <div className="flex justify-between font-mono text-[8px] text-[rgba(230,90,70,0.7)]">
                <span>GRID: DJS_5</span>
                <span>CH_01 //</span>
              </div>
              <div className="font-serif text-3xl font-bold tracking-tighter text-[var(--text)] text-left leading-none opacity-80">
                SWISS LAB
              </div>
              <div className="text-[7.5px] font-mono text-[var(--muted)] text-right">
                1957 CATALOG STUDY
              </div>
            </div>
          </div>
        );
      case 'kora':
        return (
          <div className="w-full h-full bg-[rgba(220,160,30,0.06)] flex items-center justify-center relative">
            <div className="flex items-center gap-1.5">
              {[12, 28, 16, 32, 20, 10].map((h, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-[var(--accent)] rounded-full" 
                  style={{ height: `${h}px`, opacity: 0.3 + (i * 0.1) }}
                />
              ))}
            </div>
            <div className="absolute bottom-2 right-3 font-mono text-[8px] text-[var(--muted)]">KORA // EQUALIZER</div>
          </div>
        );
      case 'canteen':
        return (
          <div className="w-full h-full bg-[rgba(32,145,145,0.06)] flex items-center justify-center relative p-4">
            <div className="border border-[var(--border)] bg-[var(--bg)] p-3 w-10/12 max-w-[170px] flex flex-col items-center">
              <svg className="w-8 h-8 text-[var(--accent)] opacity-40 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2V22M17 5H9.5A3.5 3.5 0 0 0 6 8.5V8.5A3.5 3.5 0 0 0 9.5 12H14.5A3.5 3.5 0 0 1 18 15.5V15.5A3.5 3.5 0 0 1 14.5 19H6" />
              </svg>
              <div className="text-[8px] font-mono text-[var(--text)]">TICKET #1842</div>
              <div className="text-[7px] font-mono text-[var(--muted)] mt-0.5">EST. TIME: 4 MIN</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-[var(--bg2)] flex items-center justify-center">
            <span className="text-[10px] font-mono text-[var(--muted)]">PROJECT ASSET ARCHIVE</span>
          </div>
        );
    }
  };

  return (
    <div className="w-full relative z-10 pt-[72px] min-h-screen pb-12">
      
      {/* ── HEADER ── */}
      <section className="px-6 py-12 md:px-12 md:py-16 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>PROJECTS</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-[var(--text)] tracking-tight">
              All Works
            </h1>
          </div>

          {/* Categories Tab Pill Controls */}
          <div className="flex flex-wrap border border-[var(--border)] bg-[var(--bg3)] self-start md:self-auto rounded-md overflow-hidden p-0.5">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => setActiveCat(btn.id)}
                className={`px-4 py-2 text-[10px] uppercase font-sans tracking-wider transition-all duration-300 cursor-pointer focus:outline-none rounded-sm ${
                  activeCat === btn.id
                    ? 'bg-[var(--text)] text-[var(--bg)] font-medium'
                    : 'text-[var(--muted)] hover:text-[var(--text)] bg-transparent'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS GRID WITH ENTRANCE ANIMATIONS ── */}
      <section className="px-6 py-12 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.5px] bg-[var(--border)] border border-[var(--border)] overflow-hidden"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, scale: 0.98, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelectProject(proj.id)}
                  className="group bg-[var(--bg3)] p-6 hover:bg-[var(--card)] transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[380px]"
                >
                  {/* Procedurally Drawn Asset Frame */}
                  <div className="w-full h-[200px] border border-[var(--border)] overflow-hidden rounded-sm mb-6 bg-[var(--bg2)] transition-colors duration-400">
                    {renderProjectMockup(proj.id)}
                  </div>

                  {/* Metadata and texts */}
                  <div className="flex-grow flex flex-col justify-end">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {proj.tags.map((tg, i) => (
                        <span 
                          key={i} 
                          className="text-[8px] uppercase tracking-widest px-2 py-0.5 border border-[var(--border)] text-[var(--muted)]"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-200 mb-1.5">
                      {proj.title}
                    </h3>

                    <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                      {proj.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-6 md:px-12 border-t border-[var(--border)] flex flex-wrap gap-4 items-center justify-between bg-[var(--bg3)] text-[10px] text-[var(--muted)] font-mono mt-12">
        <div>ANISHKA GUPTA — PORTFOLIO '26</div>
        <div>© 2026 · CREATIVE & RESEARCH · ALL RIGHTS RESERVED</div>
      </footer>

    </div>
  );
}


// ==========================================
// FILE: AboutView.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


function AboutView() {
  const [isProfileHovered, setIsProfileHovered] = useState(false);

  return (
    <div className="w-full relative z-10 pt-[72px] min-h-screen bg-[var(--bg)] pb-12">
      
      {/* ── ABOUT HERO / AVATAR ── */}
      <section className="snap-start snap-always px-6 py-12 md:px-12 md:py-20 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Block - Elegant profile card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsProfileHovered(true)}
            onMouseLeave={() => setIsProfileHovered(false)}
            className="w-full h-[360px] md:h-[480px] border border-[var(--border)] bg-[var(--bg3)] p-6 rounded-sm relative overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none select-none"
          >
            <div className="flex justify-between font-mono text-[9px] text-[var(--muted)]">
              <span>BIOMETRIC_MODEL_AXIS // 0.1</span>
              <span>INDEX: NID_2024_01</span>
            </div>

            {/* Structured/Artistic cross-fade viewport */}
            <div className="my-auto flex flex-col items-center justify-center relative w-full h-[240px] md:h-[320px]">
              <AnimatePresence mode="wait">
                {!isProfileHovered ? (
                  <motion.div
                    key="picture"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center justify-center gap-4 text-center"
                  >
                    {/* Artistic Vector Portrait of the designer */}
                    <div className="relative w-36 h-36 rounded-full border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center shadow-lg">
                      <svg className="w-24 h-24 text-[var(--accent)]" viewBox="0 0 100 100" fill="none">
                        <path d="M30,35 C30,22 40,15 50,15 C60,15 70,22 70,35 C70,55 62,68 50,68 C38,68 30,55 30,35 Z" stroke="currentColor" strokeWidth="1" />
                        <circle cx="42" cy="38" r="6" stroke="currentColor" strokeWidth="1" />
                        <circle cx="58" cy="38" r="6" stroke="currentColor" strokeWidth="1" />
                        <path d="M48,38 L52,38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                        <path d="M30,30 C35,21 42,19 50,21 C58,19 65,21 70,30" stroke="currentColor" strokeWidth="1" />
                        <path d="M44,68 L44,78 L34,84" stroke="currentColor" strokeWidth="1" />
                        <path d="M56,68 L56,78 L66,84" stroke="currentColor" strokeWidth="1" />
                        <circle cx="50" cy="38" r="1.5" fill="var(--accent2)" />
                      </svg>
                      <div className="absolute -bottom-1.5 bg-[var(--bg3)] border border-[var(--border)] px-2 py-0.5 text-[8px] font-mono rounded text-[var(--accent)] shadow-sm uppercase tracking-wider">
                        PORTRAIT // ACTIVE
                      </div>
                    </div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)]">Hover to reveal coordinates</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="coordinates"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <div className="relative w-32 h-32 rounded-full border border-[var(--accent)] flex items-center justify-center mb-6">
                      
                      {/* SVG profile model coordinates */}
                      <svg className="w-20 h-20 text-[var(--accent)]" viewBox="0 0 100 100" fill="none">
                        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
                        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.8" />
                        <path d="M22,82 C32,68 42,66 50,66 C58,66 68,68 78,82" stroke="currentColor" strokeWidth="1" />
                        <circle cx="50" cy="44" r="16" stroke="currentColor" strokeWidth="1" />
                        <path d="M50,28 L50,60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 1" />
                        <path d="M34,44 L66,44" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 1" />
                        <circle cx="50" cy="44" r="2" fill="currentColor" />
                      </svg>

                      <div className="absolute top-0 right-0 p-1 bg-[var(--bg3)] border border-[var(--border)] text-[8px] font-mono leading-none text-[var(--accent2)]">
                        PASS_AA
                      </div>
                    </div>

                    <h2 className="font-serif text-2xl font-medium text-[var(--text)]">Anishka Gupta</h2>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mt-1">
                      Visual & Interaction Designer
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex justify-between items-end">
              <div className="text-[8px] font-mono text-[var(--muted)] leading-tight">
                BOUND_H: 500px<br />
                BOUND_W: 100%
              </div>
              <div className="p-2 border border-[var(--border)] bg-[var(--bg2)] font-mono text-[8px] text-[var(--accent)]">
                SUMMER_2026 // OPEN
              </div>
            </div>
          </motion.div>

          {/* Right Block - Intention Copywriting */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)]">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>WHO I AM</span>
            </div>
            
            <h1 className="font-serif text-3.5xl md:text-5xl text-[var(--text)] tracking-tight leading-tight">
              Designing to solve, <br />
              Iterating to understand.
            </h1>

            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Hi, I'm Anishka — an active, curious designer currently completing my first year as a Bachelor of Design student at the National Institute of Design. I occupy the overlaps where analytical systems and structural human-empathy meet.
            </p>
            
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              I grew up at the intersections of engineering blueprints and physical fine-arts. This balance taught me to value both sides of a creative problem: establishing robust visual grid structures and taking deep qualitative leaps to understand someone's daily life.
            </p>

            <p className="text-sm text-[var(--muted)] leading-relaxed">
              I am fascinated by offline-first, light applications, and low-complexity software. I believe design shines brightest when stripped of noise, serving extreme contexts with radical humility.
            </p>

            <div className="pt-4 border-t border-[var(--border)]">
              <span className="text-xs uppercase font-mono tracking-wider text-[var(--accent2)] font-semibold block mb-2">
                ACTIVE IN // 2026
              </span>
              <p className="text-xs text-[var(--muted)]">
                Currently looking for design internship portfolios to consult or co-author for Summer 2026.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ── DESIGN PHILOSOPHY ── */}
      <section className="snap-start snap-always px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-[var(--bg3)]">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)]">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>PHILOSOPHY</span>
            </div>
            <h2 className="font-serif text-2.5xl md:text-4.5xl text-[var(--text)]">
              How I frame design
            </h2>
            <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">
              Design is not decoration or a compilation of pre-selected template structures. It's the practical, slow, reflective discipline of parsing massive chaos into clear instructions and honest graphics.
            </p>
          </div>

          <div className="p-8 border-l-2 border-[var(--accent)] bg-[var(--bg)] flex gap-4">
            <Quote size={24} className="text-[var(--accent)] shrink-0" />
            <div>
              <p className="font-serif text-lg md:text-xl italic text-[var(--text)] leading-relaxed font-light mb-4">
                "Good design is visually invisible. It feels completely inevitable to the person, as if there was never any other logical configuration available."
              </p>
              <span className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)]">
                — Dieter Rams, a core structural alignment
              </span>
            </div>
          </div>

        </motion.div>
      </section>

      {/* ── EDUCATIONAL TIMELINE ── */}
      <section className="snap-start snap-always px-6 py-16 md:px-12 md:py-24 border-b border-[var(--border)] bg-[var(--bg2)]">
        <motion.div 
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>EXPERIENCE & EDUCATION</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4.5xl text-[var(--text)]">
              The Journey So Far
            </h2>
          </div>

          {/* Stepped line layout */}
          <div className="space-y-0">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-[var(--border)] lg:hover:bg-[rgba(255,255,255,0.01)] transition-colors duration-200">
                
                {/* Years */}
                <div className="md:col-span-3 text-xs font-mono font-semibold text-[var(--accent)]">
                  {item.year} //
                </div>

                {/* Body */}
                <div className="md:col-span-9 space-y-2">
                  <h4 className="font-serif text-xl font-medium text-[var(--text)]">
                    {item.title}
                  </h4>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
                    {item.institution}
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </motion.div>
      </section>

      {/* ── RECTOR INTERESTS (BEYOND DESIGN) ── */}
      <section className="snap-start snap-always px-6 py-16 md:px-12 md:py-24 border-b border-[var(--border)] bg-[var(--bg)]">
        <motion.div 
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto"
        >
          
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>OUTSIDE THE CANVAS</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4.5xl text-[var(--text)]">
              What Else Shapes My Eye
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTERESTS.map((item, idx) => {
              // Determine icons representing category
              const renderIcon = (i: number) => {
                if (i === 0) return <Camera size={20} />;
                if (i === 1) return <BookOpen size={20} />;
                return <Globe size={20} />;
              };

              return (
                <div key={idx} className="p-6 bg-[var(--bg3)] border border-[var(--border)] rounded-sm flex flex-col justify-between min-h-[190px]">
                  <div className="text-[var(--accent)] p-2.5 border border-[var(--border)] bg-[var(--bg2)] rounded self-start mb-6">
                    {renderIcon(idx)}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[var(--text)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-6 md:px-12 border-t border-[var(--border)] flex flex-wrap gap-4 items-center justify-between bg-[var(--bg3)] text-[10px] text-[var(--muted)] font-mono">
        <div>ANISHKA GUPTA — PORTFOLIO '26</div>
        <div>© 2026 · CREATIVE & RESEARCH · ALL RIGHTS RESERVED</div>
      </footer>

    </div>
  );
}


// ==========================================
// FILE: ContactView.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


function ContactView() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const socialLinks = [
    { name: 'LinkedIn', handle: '@anishkagupta', url: 'https://linkedin.com' },
    { name: 'Behance', handle: '@anishkagupta', url: 'https://behance.net' },
    { name: 'Dribbble', handle: '@anishkagupta', url: 'https://dribbble.com' },
    { name: 'Instagram', handle: '@anishka.design', url: 'https://instagram.com' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all parameter fields before triggering a transmit.');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate sending packet over a real low-data line (mimicking PortCall parameters!)
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // store in local storage to simulate persistence!
      const outbox = JSON.parse(localStorage.getItem('anishka_outbox') || '[]');
      outbox.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem('anishka_outbox', JSON.stringify(outbox));
      setFormData({ name: '', email: '', message: '' });
    }, 1100);
  };

  return (
    <div className="w-full relative z-10 pt-[72px] min-h-screen bg-[var(--bg)] pb-12">
      
      <section className="px-6 py-12 md:px-12 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Avails & Email */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-3">
                <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                <span>COMMUNICATIONS</span>
              </div>
              <h1 className="font-serif text-3.5xl md:text-5xl text-[var(--text)] tracking-tight mb-4">
                Let's start <br />a conversation
              </h1>
              <p className="text-sm text-[var(--muted)] max-w-[46ch] leading-relaxed">
                Whether you have an upcoming user-research project, seek a meticulous visual design intern, or simply want to debate pixel thresholds -- I make it a point to response in 24 hours.
              </p>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-2">
                DIRECT CLIENT DECK INBOX //
              </div>
              <a 
                href="mailto:hello@anishkagupta.design"
                className="font-serif text-2xl md:text-3.5xl text-[var(--accent)] hover:text-[var(--accent2)] transition-colors duration-200 border-b border-dashed border-[var(--accent)] hover:border-[var(--accent2)] pb-1.5 inline-block"
              >
                hello@anishkagupta.design
              </a>
            </div>

            {/* Availability Alert block */}
            <div className="p-6 bg-[rgba(192,132,252,0.06)] border border-[rgba(192,132,252,0.18)] max-w-sm">
              <div className="flex items-center gap-2 text-[var(--accent2)] text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-[var(--accent2)] animate-pulse" />
                <span>INTERNSHIP SEARCH LIVE</span>
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Now vetting roles for Summer 2026. Looking for design schools or collaborative design groups seeking strict user care and strong typography principles.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction form & Social hubs */}
          <div className="space-y-12">
            
            {/* Social card link arrays */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-4">
                FIND ME ACROSS CHANNELS //
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[var(--border)] border border-[var(--border)] rounded-sm overflow-hidden">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-5 bg-[var(--bg3)] hover:bg-[var(--bg2)] transition-all duration-200 flex justify-between items-center group"
                  >
                    <div>
                      <div className="text-xs font-sans font-medium text-[var(--text)]">{soc.name}</div>
                      <div className="text-[10px] font-mono text-[var(--muted)] mt-0.5">{soc.handle}</div>
                    </div>
                    <ArrowUpRight size={14} className="text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Drop simple message box */}
            <div className="p-6 md:p-8 bg-[var(--bg3)] border border-[var(--border)]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-6">
                DROP A SYSTEM PACKET // OUTBOX
              </div>

              {success ? (
                <div className="p-6 border border-[var(--accent2)] bg-[rgba(192,132,252,0.04)] text-center rounded-sm">
                  <CheckCircle size={32} className="text-[var(--accent2)] mx-auto mb-3" />
                  <h3 className="font-serif text-xl font-medium text-[var(--text)] mb-2">
                    Packet queued successfully //
                  </h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed max-w-xs mx-auto mb-4">
                    Your transmission has been logged into Anishka's local database. She will parse it shortly!
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-[10px] uppercase font-mono tracking-widest bg-[var(--text)] text-[var(--bg)] px-4 py-2 hover:opacity-90 transition-opacity cursor-pointer inline-block"
                  >
                    Transmit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {error && (
                    <div className="p-3 border border-rose-500/20 bg-rose-500/5 text-xs text-rose-400 flex items-center gap-2">
                      <AlertTriangle size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="name-input" className="block text-[8px] font-mono uppercase tracking-wider text-[var(--muted)] mb-1">
                      Your Name
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Anishka Gupta"
                      className="w-full text-xs bg-[var(--bg2)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--text)] px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[rgba(116,154,148,0.3)]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email-input" className="block text-[8px] font-mono uppercase tracking-wider text-[var(--muted)] mb-1">
                      Email address
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="anishka@designinstitute.edu"
                      className="w-full text-xs bg-[var(--bg2)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--text)] px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[rgba(116,154,148,0.3)]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="msg-input" className="block text-[8px] font-mono uppercase tracking-wider text-[var(--muted)] mb-1">
                      Payload Message
                    </label>
                    <textarea
                      id="msg-input"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your design challenge..."
                      className="w-full text-xs bg-[var(--bg2)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--text)] px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[rgba(116,154,148,0.3)] resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full flex items-center justify-center gap-2 text-[10px] uppercase font-mono tracking-widest py-3.5 bg-[var(--accent)] text-[var(--nav-bg)] hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer"
                  >
                    <span>{loading ? 'Transmitting GZIP...' : 'Send Message →'}</span>
                    {!loading && <Send size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />}
                  </button>

                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-6 md:px-12 border-t border-[var(--border)] flex flex-wrap gap-4 items-center justify-between bg-[var(--bg3)] text-[10px] text-[var(--muted)] font-mono mt-12">
        <div>ANISHKA GUPTA — PORTFOLIO '26</div>
        <div>© 2026 · CREATIVE & RESEARCH · ALL RIGHTS RESERVED</div>
      </footer>

    </div>
  );
}


// ==========================================
// FILE: CaseStudyView.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


interface CaseStudyViewProps {
  projectId: string;
  onBack: () => void;
}

// Custom data for each case study to make the pages authentic and visually descriptive
const CASE_STUDY_METADATA: Record<string, {
  problem: string;
  goal: string;
  solutionTitle: string;
  solutionDesc: string;
  accentQuote: string;
  customStats: { stat: string; text: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
}> = {
  portcall: {
    problem: 'Seafarers face intense mental isolation during months-long deep-ocean voyages. High satellite data costs and unstable latency make standard VoIP apps drop calls immediately, leaving families completely out of reach.',
    goal: 'Design a low-data VoIP companion app capable of maintaining compressed audio streams below 6 Kbps, incorporating offline queuing and clear status guides to ease seafarer anxiety.',
    solutionTitle: 'Low-overhead Audio Bitrate Streamer',
    solutionDesc: 'By dynamically scaling audio voice codecs down to 4.8 Kbps, and compiling an ultra-flat interface that caches outbox dial queues and latency status reports locally, seafarers stay connected.',
    accentQuote: 'Connecting with family is a basic human necessity, not a luxury. When signal density hits zero, the design structure must step back and provide pure, reliable functional utility.',
    customStats: [
      { stat: '5.2 Kbps', text: 'Stability Threshold', desc: 'Sustained clear voice calling through extreme marine satellite speed-caps.' },
      { stat: '-80%', text: 'Data Overhead', desc: 'Reduced package size compared to general consumer mobile calling products.' },
      { stat: '98%', text: 'Uptime Reliability', desc: 'Continuous queue caching during prolonged oceanic network dropouts.' },
      { stat: '9.2/10', text: 'Social Connection', desc: 'Improved seafarer emotional reassurance during active cargo voyages.' }
    ],
    process: [
      { step: 'Step 01', title: 'Maritime Ethnography', desc: 'Studied satellite availability logs on active cargo vessels and modeled high-latency ping buffers.' },
      { step: 'Step 02', title: 'Streamlined Codec Core', desc: 'Optimized voice packet sizes and audio frequencies to fit into narrow satellite bands.' },
      { step: 'Step 03', title: 'Tactile Queue HUD', desc: 'Designed low-light screen modes, a local contacts cache, and visual queue indicators for outgoing audio cues.' }
    ]
  },
  bloom: {
    problem: 'Dogs with chronic health conditions require highly individualized, medicated diets. However, commercial pet foods do not support custom recipes, making home-made solutions labor-intensive, error-prone, and difficult to calibrate.',
    goal: 'Formulate an intuitive tablet-first customization flow letting pet owners build tailored diets from scratch, select organic bases, and embed precise dosages of veterinary medicines.',
    solutionTitle: 'Canine Recipe Formulation Engine',
    solutionDesc: 'An interactive custom composition hub mapping food weights, organic protein bases, and pharmaceutical formulas into a secure, veterinary validated meal recipe.',
    accentQuote: 'Our pets are family, yet we feed them standardized dry formulas. Supporting canine longevity means treating their nutritional medicine with interactive, pristine design care.',
    customStats: [
      { stat: '100%', text: 'Vet Verification', desc: 'Guaranteed nutritional safety with real-time vet formula checks.' },
      { stat: '0% Error', text: 'Medication Overlays', desc: 'Prevents conflicting ingredients via proactive medication alerts.' },
      { stat: '3.4 Min', text: 'Bespoke Recipe Mix', desc: 'Enabling owners to cook complex chronic recipes without safety concerns.' },
      { stat: '85%', text: 'Dose Adherence', desc: 'Massive improvement in administering medicines disguised seamlessly in kibble.' }
    ],
    process: [
      { step: 'Step 01', title: 'Nutritional Discovery', desc: 'Interviewed veterinarians and canine specialists to map medicine limits and protein guidelines.' },
      { step: 'Step 02', title: 'Bespoke Recipe Mixer', desc: 'Designed custom weight-slider UI dials and dynamic meal composition visual charts.' },
      { step: 'Step 03', title: 'Medication Guardrails', desc: 'Structured smart dosage constraint alerts to instantly guide owners during recipe compilation.' }
    ]
  },
  flux: {
    problem: 'Seasonal migrations of livestock and local wildlife cause devastating highway collisions, yet drivers and herders have no real-time visual tools to prevent structural corridors from intersecting.',
    goal: 'Build an interactive geo-spatial awareness layer for Google Maps that displays seasonal migration patterns, herd movements, and crossing corridor alerts to keep animal transits secure.',
    solutionTitle: 'Geo-Spatial Corridor Overlays',
    solutionDesc: 'A series of high-contrast, responsive animated overlay vector layers that display wildlife corridors and herd speeds directly onto Google Maps frames.',
    accentQuote: 'Data-driven conservation is most powerful when experienced on public maps. By mapping migration corridors, we create shared landscapes that respect animal paths.',
    customStats: [
      { stat: '-45%', text: 'Highway Collisions', desc: 'Substantial decline in trans-highway livestock accidents under active corridor warnings.' },
      { stat: '12 Tracks', text: 'Mapped Corridors', desc: 'Comprehensive interactive transhumance trails overlaying major regional freeways.' },
      { stat: '500 ms', text: 'Layer Render Time', desc: 'Optimized vector maps compilation that stays lightweight on mobile connections.' },
      { stat: '92%', text: 'Herd Reporting', desc: 'Simple crowd-sourced reports submitted directly by pastoralists in under two taps.' }
    ],
    process: [
      { step: 'Step 01', title: 'GIS Data Synthesis', desc: 'Gathered satellite-collared herd reports and ecological vector archives to parse tracking nodes.' },
      { step: 'Step 02', title: 'Visual Path Compilation', desc: 'Developed clean, high-contrast animal-tracking lines with customizable opacity to prevent maps clutter.' },
      { step: 'Step 03', title: 'Adaptive Alerts HUD', desc: 'Created proximity alerts and dynamic driving guide overlays based on seasonal herd transits.' }
    ]
  },
  'grid-studies': {
    problem: 'Industrial depot workers waste hours scanning and sorting hardware equipment on slow, bloated warehouse scanners that fail offline, create high glare, or lack direct auditing guides.',
    goal: 'Create a resilient industrial tracking interface featuring split-second responsive layouts, high-contrast grid sorting, and clear voice-activated feedback keys for blind-scanning.',
    solutionTitle: 'High-Performance Inventory HUD',
    solutionDesc: 'An offline-first inventory interface optimized for rugged tablets, displaying item cells in high-density grid formats alongside audio TTS scanners.',
    accentQuote: 'Industrial interfaces shouldn\'t feel punitive. Designing for physical labor means creating lightning-fast layouts that respect the operator\'s speed and attention.',
    customStats: [
      { stat: '0.8 Sec', text: 'Scan to Ledger', desc: 'Split-second item confirmation times over local wireless depot loops.' },
      { stat: '100%', text: 'Offline Resilience', desc: 'Full database caching capabilities during prolonged storage dead-zone signals.' },
      { stat: '+38%', text: 'Tonnage Managed', desc: 'Substantial increase in operator pick speeds over manual paper workflows.' },
      { stat: '0 Error', text: 'Mispicked Shipments', desc: 'Complete eradication of inventory picking errors using TTS audio aids.' }
    ],
    process: [
      { step: 'Step 01', title: 'Floor Observation', desc: 'Shadowed forklift drivers and warehouse managers to identify scanning dead-zones and glare.' },
      { step: 'Step 02', title: 'High-Density Grid Cells', desc: 'Developed compact layouts and typographic structures, displaying item locations within clean cells.' },
      { step: 'Step 03', title: 'Scanner Feedback Logs', desc: 'Developed responsive auditory buzzers and TTS scan logging queues to support continuous blind tracking.' }
    ]
  }
};

function CaseStudyView({ projectId, onBack }: CaseStudyViewProps) {
  const [carouselIdx, setCarouselIdx] = useState(0);
  
  // Custom states for interactive playground modules
  // Canifera (bloom) States
  const [bloomColor, setBloomColor] = useState<string>('rgba(197,90,63,0.7)');
  const [bloomLeafScale, setBloomLeafScale] = useState<number>(1.0);
  
  // Livestock Migration (flux) States
  const [fluxCheckedHabits, setFluxCheckedHabits] = useState<Record<string, boolean>>({
    'Geofence alerts active': true,
    'Pastoralist route synced': false,
    'Highway hazard warning': true,
    'Speed restriction active': false
  });
  
  // EquipScan (grid-studies) States
  const [gridColumns, setGridColumns] = useState<number>(4);
  const [gridGutter, setGridGutter] = useState<number>(16);
  const [textShift, setTextShift] = useState<number>(0);

  const meta = CASE_STUDY_METADATA[projectId] || CASE_STUDY_METADATA.portcall;
  const project = PROJECTS.find(p => p.id === projectId) || PROJECTS[0];
  const totalSteps = meta.process.length;

  const handlePrev = () => {
    setCarouselIdx((prev) => (prev - 1 + totalSteps) % totalSteps);
  };

  const handleNext = () => {
    setCarouselIdx((prev) => (prev + 1) % totalSteps);
  };

  // Helper to toggle a habit checked in Flux interactive tool
  const toggleHabit = (name: string) => {
    setFluxCheckedHabits(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // Render high-fidelity graphic blueprint picture placeholders (3 per project)
  const renderBlueprintBoard = (boardIdx: number) => {
    switch (projectId) {
      case 'portcall': // SeaCall
        if (boardIdx === 0) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded flex flex-col items-center justify-center p-2 relative overflow-hidden">
              <span className="text-[7.5px] font-mono text-[var(--accent)] mb-1 opacity-75">AUDIO STREAM CODEC STEREOTYPE</span>
              <svg className="w-full h-12 text-[var(--accent2)] opacity-40 animate-pulse" viewBox="0 0 100 30">
                <path d="M0,15 L10,15 L15,5 L20,25 L25,10 L30,20 L35,15 L45,15 L50,0 L55,30 L60,10 L65,22 L70,12 L75,18 L80,15 L100,15" fill="none" stroke="currentColor" strokeWidth="0.8" />
                <path d="M0,15 Q30,-5 60,15 T100,15" fill="none" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="50" cy="0" r="2.5" fill="var(--accent2)" />
              </svg>
            </div>
          );
        }
        if (boardIdx === 1) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded p-2.5 font-mono text-[7px] text-[var(--muted)] flex flex-col justify-between">
              <span className="text-[7.5px] font-semibold text-[var(--accent)]">LOW-OVERHEAD PACKET SPLIT // 4.8KBPS</span>
              <div className="grid grid-cols-4 gap-1">
                {['VOIP_H1', 'VOIP_H2', 'VOIP_D3', 'CODE_X2', 'BURS_9', 'BUFF_E4', 'PACK_02', 'TERM_9A'].map((hex, i) => (
                  <div key={i} className="border border-[var(--border)] p-1 bg-[var(--bg3)] text-center text-[6.5px]">
                    {hex}
                  </div>
                ))}
              </div>
            </div>
          );
        }
        return (
          <div className="w-full h-24 bg-[var(--bg2)] rounded p-2 relative flex items-center justify-center">
            <div className="w-9/12 h-5/6 border border-dashed border-[var(--border)] bg-[var(--bg3)] rounded p-1.5 flex flex-col justify-between">
              <div className="flex justify-between font-mono text-[6px]">
                <span>CABIN_LOW_LIGHT_HUD</span>
                <span className="text-[var(--accent)] font-semibold">AMOLED METRIC ok</span>
              </div>
              <div className="h-1 w-full bg-[var(--accent2)]/30 rounded" />
              <div className="h-1 w-2/3 bg-[var(--accent)]/30 rounded" />
            </div>
          </div>
        );

      case 'bloom': // Canifera
        if (boardIdx === 0) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded flex flex-col items-center justify-center p-1 font-mono text-[7px] relative">
              <span className="text-[7px] text-[var(--accent2)]">KIBBLE & MEDICINE INTEGRATION VECTOR</span>
              <svg className="w-14 h-14 text-[var(--muted)] opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75">
                <rect x="4" y="8" width="16" height="8" rx="4" strokeDasharray="1 1" />
                <circle cx="12" cy="12" r="3" fill="var(--accent2)" />
                <path d="M4,12 L8,12 M16,12 L20,12" />
              </svg>
            </div>
          );
        }
        if (boardIdx === 1) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded flex items-center justify-center p-2 relative">
              <div className="w-11/12 h-5/6 border border-dashed border-[var(--accent)] opacity-50 rounded-sm relative p-2 flex flex-col justify-between">
                <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-[var(--border)]" />
                <span className="text-[6.5px] font-mono text-[var(--text)]">[TAB_ALIGNMENT_SYS]</span>
                <span className="text-[6.5px] font-mono self-end text-right">PILL EMBED DEPTH</span>
              </div>
            </div>
          );
        }
        return (
          <div className="w-full h-24 bg-[var(--bg2)] rounded p-2.5 font-mono text-[7px] flex flex-col justify-between">
            <span className="text-[7.5px] text-[var(--accent)]">INGREDIENT NUTRITIONAL RATIOS</span>
            <div className="flex gap-1.5 justify-around mt-1">
              {['#C55A3F', '#4D6151', '#ECA146'].map((c, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className="w-6 h-6 rounded-full border border-[var(--border)] shadow-sm" style={{ backgroundColor: c }} />
                  <span className="text-[5.5px] text-[var(--muted)]">{i === 0 ? 'Protein' : i === 1 ? 'Meds' : 'Vitamins'}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'flux': // Livestock Migration
        if (boardIdx === 0) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded p-2 flex items-center justify-center relative">
              <svg className="w-16 h-16 text-indigo-400 opacity-45" viewBox="0 0 40 40">
                <line x1="5" y1="20" x2="35" y2="20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                <path d="M10,8 Q20,32 30,8" fill="none" stroke="var(--accent)" strokeWidth="0.8" />
                <circle cx="20" cy="20" r="3" fill="var(--accent2)" />
                <circle cx="10" cy="8" r="1.5" fill="currentColor" />
                <circle cx="30" cy="8" r="1.5" fill="currentColor" />
              </svg>
            </div>
          );
        }
        if (boardIdx === 1) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded flex items-center justify-center p-2 relative">
              <svg className="w-16 h-16 text-indigo-300 opacity-40 animate-pulse" viewBox="0 0 30 30">
                <circle cx="15" cy="15" r="12" fill="none" stroke="currentColor" strokeWidth="0.8" />
                <polygon points="15,4 18,12 26,15 18,18 15,26 12,18 4,15 12,12" fill="none" stroke="var(--accent2)" strokeWidth="0.5" />
                <text x="15" y="11" fontSize="3" fontFamily="monospace" fill="currentColor" textAnchor="middle">ANM_DIR</text>
              </svg>
            </div>
          );
        }
        return (
          <div className="w-full h-24 bg-[var(--bg2)] rounded p-2 relative overflow-hidden flex items-center justify-center">
            <div className="absolute w-12 h-12 bg-indigo-500/10 rounded-full filter blur-md animate-pulse" />
            <div className="border border-[var(--border)] p-2 bg-[var(--bg3)]/90 rounded text-[7.5px] font-mono text-[var(--muted)] text-center max-w-[90%]">
              CORRIDOR ALERT: PROXIMITY WARN RADIUS 500M
            </div>
          </div>
        );

      case 'grid-studies': // EquipScan
        if (boardIdx === 0) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded p-2 relative flex items-center justify-center">
              <div className="w-10/12 h-5/6 grid grid-cols-12 gap-1 opacity-45">
                {Array(12).fill(null).map((_, i) => (
                  <div key={i} className={`bg-rose-500/15 h-full ${i % 3 === 0 ? 'border-r border-rose-500' : 'border-r border-dashed border-rose-300'}`} />
                ))}
              </div>
            </div>
          );
        }
        if (boardIdx === 1) {
          return (
            <div className="w-full h-24 bg-[var(--bg2)] rounded p-2.5 flex flex-col justify-end text-left relative overflow-hidden">
              <div className="absolute top-2 left-2 text-[6px] font-mono text-[var(--muted)] font-bold">TTS FEEDBACK WAVEFORM</div>
              <svg className="w-full h-8 text-rose-500 opacity-60 mt-4" viewBox="0 0 100 20">
                <path d="M0,10 L10,12 L20,2 L30,18 L40,10 L50,15 L60,4 L70,16 L80,10 L100,10" fill="none" stroke="currentColor" strokeWidth="0.75" />
              </svg>
            </div>
          );
        }
        return (
          <div className="w-full h-24 bg-[var(--bg2)] rounded p-2 flex flex-col justify-around font-mono text-[7px] text-[var(--text)]">
            <div className="flex justify-between border-b border-[var(--border)] pb-1">
              <span>SCAN_CACHE: 18 slips</span>
              <span className="text-rose-400">SYNC_OK</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border)] pb-1">
              <span>LEDGER COLUMNS: 18</span>
              <span>INDEX: LOCAL_SQL</span>
            </div>
          </div>
        );
    }
  };

  // Helper to fetch matching description metadata for boards
  const getBlueprintMeta = (boardIdx: number) => {
    const list: Record<string, { title: string; desc: string }[]> = {
      portcall: [
        { title: 'Satellite Position Signal Map', desc: 'Satellite trajectory track telemetry buffers' },
        { title: 'Low-overhead Vocal Bitrate Spec', desc: 'Audio packet compression frequency mapping logs' },
        { title: 'Rugged Cabin Screen Contrast Spec', desc: 'AMOLED high contrast night-shift legibility standards' }
      ],
      bloom: [
        { title: 'Canine Nutritional Weight Planner', desc: 'Active caloric ratios and protein formulations' },
        { title: 'Bespoke Pill Deboss Alignment Core', desc: 'Medicine spatial integration limits and specifications' },
        { title: 'Veterinary Verified Swatch Matrix', desc: 'Target ingredient toxicity guardrail matrices' }
      ],
      flux: [
        { title: 'Wildlife Migration Spatial Vectors', desc: 'Corridor coordinate sweep telemetry charts' },
        { title: 'Transhumance Herd Crossing Logs', desc: 'Real-time seasonal herd volume metrics' },
        { title: 'Adaptive Maps Proximity HUD Matrix', desc: 'Dynamic driving alerts overlay coordinates' }
      ],
      'grid-studies': [
        { title: 'High-Density Rugged Barcode Grid', desc: 'Fast scanning barcode reading calibration cells' },
        { title: 'Auditory TTS Synthesizer Blueprint', desc: 'Voice-assisted scan feedback frequency mappings' },
        { title: 'Offline Database Caching Interface', desc: 'Local indexed storage tables buffering specs' }
      ]
    };
    return (list[projectId] || list.portcall)[boardIdx];
  };

  // Render a visually stunning interactive sandbox for each unique project
  const renderInteractiveSandbox = () => {
    switch (projectId) {
      case 'portcall': // SeaCall
        return (
          <div className="w-full bg-[rgba(32,145,145,0.06)] rounded-sm border border-[var(--border)] p-6 font-mono text-[10px] text-[var(--muted)] flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
              <span className="flex items-center gap-1.5 text-[var(--accent)] font-semibold uppercase">
                <span className="w-2 h-2 rounded-full bg-[var(--accent2)] animate-[ping_1.5s_infinite]" />
                SEACALL // Marine Low-Bandwidth Dial Terminal
              </span>
              <span className="text-[9px]">UPLINK_BANDWIDTH: 5.2 Kbps</span>
            </div>

            {/* Interactive console area */}
            <div className="my-auto space-y-4 py-4">
              <div className="border border-[var(--border)] p-3.5 bg-[var(--bg)] rounded text-xs space-y-2">
                <div className="text-[10px] text-[var(--accent)] font-bold uppercase tracking-wider">LIVE VOICE TELEMETRY STREAM</div>
                <div className="text-[var(--text)] font-sans italic my-1">
                  "Uplink channel active. Real-time VoIP audio packet compression active at 1.4Kbps satellite threshold."
                </div>
                <div className="flex justify-between text-[9px] font-mono text-[var(--muted)] pt-1 border-t border-dashed border-[var(--border)]">
                  <span>FRAME DURATION: 20 ms</span>
                  <span className="text-[var(--accent2)]">SYNCED ✓</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[var(--border)] p-3 bg-[var(--bg3)] rounded">
                  <div className="text-[8px] uppercase tracking-wider">SATELLITE SECTOR</div>
                  <div className="text-sm font-semibold text-[var(--text)] mt-1">Deep Atlantic IV</div>
                </div>
                <div className="border border-[var(--border)] p-3 bg-[var(--bg3)] rounded">
                  <div className="text-[8px] uppercase tracking-wider">CACHE DIAL QUEUE</div>
                  <div className="text-sm font-semibold text-[var(--accent2)] mt-1">0 Calls Pending</div>
                </div>
              </div>
            </div>

            {/* Custom interactive controls for simulation */}
            <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
              <span>VOICE CODEC STATE: COMPRESSED STREAMING</span>
              <button 
                onClick={() => {
                  alert("Simulated: Re-bursting queued seafarer voice packets via Deep Atlantic Satellite!");
                }}
                className="px-3 py-1 bg-[var(--accent)] hover:opacity-90 text-[var(--nav-bg)] uppercase font-semibold text-[8px] tracking-widest cursor-pointer rounded-sm"
              >
                Transmit Audio Packet
              </button>
            </div>
          </div>
        );

      case 'bloom': // Canifera
        return (
          <div className="w-full bg-[rgba(197,90,63,0.06)] rounded-sm border border-[var(--border)] p-6 font-mono text-[10px] text-[var(--muted)] flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
              <span className="flex items-center gap-1.5 text-[var(--accent2)] font-semibold uppercase">
                <Leaf size={11} />
                CANIFERA // Custom Canine Formulation Lab
              </span>
              <span>MEDICINE DOSAGE CAP: VET SECURE</span>
            </div>

            {/* Simulated Recipe Bowl custom composition */}
            <div className="my-auto flex flex-col md:flex-row items-center justify-center py-6 gap-8">
              {/* Product bowl container */}
              <div 
                className="w-32 h-32 rounded-full border border-[var(--border)] flex flex-col items-center justify-center p-3 relative shadow-lg transition-transform duration-500"
                style={{ 
                  backgroundColor: bloomColor,
                  transform: `scale(${bloomLeafScale})`,
                }}
              >
                <div className="absolute top-2 text-[6px] text-white font-bold tracking-widest font-mono">CANINE MEAL MIX</div>
                <div className="w-16 h-16 border border-dashed border-white opacity-60 rounded-full flex items-center justify-center text-center">
                  <span className="font-sans text-[9px] font-bold select-none text-white uppercase">{bloomColor.includes('197') ? 'Beef Base' : bloomColor.includes('116') ? 'Sweet Potato' : 'Oat Fiber'}</span>
                </div>
                <span className="absolute bottom-4 font-serif text-[7px] text-white tracking-wider">DOSAGE SIZE: {(bloomLeafScale * 100).toFixed(0)}g</span>
              </div>

              {/* Slider recipe variables control panel */}
              <div className="flex flex-col gap-3 font-sans w-40">
                <div>
                  <label className="text-[10px] text-[var(--text)] uppercase tracking-wider block mb-1">Select Ingredient Base</label>
                  <div className="flex gap-2">
                    <button onClick={() => setBloomColor('rgba(197,90,63,0.85)')} className="w-5 h-5 rounded-full bg-[var(--accent2)] border-2 border-[var(--text)]" title="Terracotta Organic Beef" />
                    <button onClick={() => setBloomColor('rgba(116,154,148,0.85)')} className="w-5 h-5 rounded-full bg-slate-500 border-2 border-transparent" title="Ash Sweet Potato" />
                    <button onClick={() => setBloomColor('rgba(220,160,30,0.85)')} className="w-5 h-5 rounded-full bg-amber-600 border-2 border-transparent" title="Ochre Organic Oats" />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-[var(--text)] uppercase tracking-wider block mb-1">Meal Portion Size</label>
                  <input 
                    type="range" 
                    min="0.8" 
                    max="1.4" 
                    step="0.1"
                    value={bloomLeafScale} 
                    onChange={(e) => setBloomLeafScale(parseFloat(e.target.value))}
                    className="w-full accent-[var(--accent2)] cursor-pointer" 
                  />
                </div>
              </div>
            </div>

            <div className="text-[8px] text-center border-t border-[var(--border)] pt-3 uppercase tracking-widest text-[var(--muted)]">
              Live canine nutrition and customized medication compounding matrix
            </div>
          </div>
        );

      case 'flux': // Livestock Migration
        return (
          <div className="w-full bg-[rgba(80,100,240,0.06)] rounded-sm border border-[var(--border)] p-6 font-mono text-[10px] text-[var(--muted)] flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
              <span className="text-indigo-400 font-semibold uppercase flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                LIVESTOCK MIGRATION // Google Maps Corridor Intersect HUD
              </span>
              <span>ENVIRONMENT SIGNAL ON</span>
            </div>

            {/* active corridors checklist */}
            <div className="my-auto py-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(fluxCheckedHabits).map(([habit, checked]) => (
                  <button
                    key={habit}
                    onClick={() => toggleHabit(habit)}
                    className={`p-3 text-left border flex items-center justify-between rounded-sm transition-all duration-300 font-sans cursor-pointer ${
                      checked 
                        ? 'bg-[var(--bg)] border-indigo-500 text-[var(--text)] shadow-sm' 
                        : 'bg-[var(--bg3)] border-[var(--border)] text-[var(--muted)] hover:border-indigo-400'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-[10px] font-medium leading-tight">{habit}</span>
                      <span className="text-[8px] opacity-60 font-mono mt-0.5">{checked ? 'TRACKING ON' : 'SUSPENDED'}</span>
                    </div>
                    {/* Visual corridor state indicator */}
                    <div 
                      className={`w-4.5 h-4.5 rounded-full flex items-center justify-center transition-all ${
                        checked ? 'bg-indigo-500 scale-110 shadow-lg' : 'bg-transparent border border-[var(--border)]'
                      }`}
                    >
                      {checked && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Corridor coordinates map sweep */}
              <div className="border border-dashed border-[var(--border)] bg-[var(--bg)] p-3 rounded-sm flex items-center justify-around h-16 relative">
                {Object.entries(fluxCheckedHabits).map(([habit, checked], idx) => (
                  <motion.div 
                    key={idx}
                    animate={{ 
                      scale: checked ? 1.5 : 0.8,
                      opacity: checked ? 1 : 0.25,
                      y: checked ? [0, -4, 0] : 0
                    }}
                    transition={{ repeat: Infinity, duration: 3, delay: idx * 0.4 }}
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      checked ? 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]' : 'bg-transparent border border-[var(--border)]'
                    }`}
                  >
                    <span className="text-[8px] text-white">✦</span>
                  </motion.div>
                ))}
                <span className="absolute bottom-1 right-2 text-[7px] text-[var(--muted)] uppercase tracking-wider">migration vector density active</span>
              </div>
            </div>

            <div className="text-[8px] text-center border-t border-[var(--border)] pt-3 uppercase tracking-widest text-[var(--muted)]">
              Interact with custom layers to see livestock awareness intersections dynamically simulate
            </div>
          </div>
        );

      case 'grid-studies': // EquipScan
        return (
          <div className="w-full bg-[rgba(230,90,70,0.06)] rounded-sm border border-[var(--border)] p-6 font-mono text-[10px] text-[var(--muted)] flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
              <span className="text-rose-500 font-semibold uppercase flex items-center gap-1">
                <Layout size={11} />
                EQUIPSCAN // Rugged Depot Barcode Shelving Grid
              </span>
              <span>INDEX SYSTEM // SQLite CACHE</span>
            </div>

            {/* Adjustable css grid warehouse visualizer */}
            <div className="my-auto py-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              
              {/* Warehouse shelf preview */}
              <div 
                className="w-full h-40 bg-[var(--bg)] border border-[var(--border)] p-3 rounded flex flex-col justify-between relative shadow-sm overflow-hidden" 
                style={{
                  paddingLeft: `${gridGutter}px`,
                  paddingRight: `${gridGutter}px`,
                }}
              >
                {/* Dotted high-density warehouse grid overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none grid opacity-10"
                  style={{
                    gridTemplateColumns: `repeat(${gridColumns}, 1fr)`,
                    gap: `${gridGutter}px`,
                    padding: `${gridGutter}px`
                  }}
                >
                  {Array(gridColumns).fill(null).map((_, i) => (
                    <div key={i} className="bg-rose-500 border-x border-rose-600 h-full w-full" />
                  ))}
                </div>

                <div className="flex justify-between items-start z-10" style={{ transform: `translateY(${textShift}px)` }}>
                  <div className="font-mono text-[10px] leading-none text-[var(--text)]">DEPOT_A2_CELL</div>
                  <span className="text-[7px] border border-rose-500 text-rose-500 px-1 py-0.5 rounded-sm">RUGGED</span>
                </div>

                <div className="text-[7.5px] text-[var(--muted)] font-mono max-w-[12ch] leading-tight z-10 uppercase">
                  Rack segment: {gridColumns} bins • row gutter {gridGutter}mm
                </div>
              </div>

              {/* Adjuster controls */}
              <div className="space-y-3 font-sans">
                <div>
                  <label className="text-[9px] uppercase tracking-wider block text-[var(--text)] mb-1">Shelving columns: {gridColumns}</label>
                  <div className="flex gap-1.5">
                    {[2, 3, 4, 6].map(num => (
                      <button 
                        key={num} 
                        onClick={() => setGridColumns(num)}
                        className={`px-3 py-1 border text-[9px] font-mono rounded cursor-pointer ${gridColumns === num ? 'bg-rose-500 text-white border-rose-500' : 'border-[var(--border)]'}`}
                      >
                        {num} cols
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-wider block text-[var(--text)] mb-1">Gutter gap size: {gridGutter}mm</label>
                  <input 
                    type="range" 
                    min="6" 
                    max="22" 
                    value={gridGutter} 
                    onChange={(e) => setGridGutter(parseInt(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer" 
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-wider block text-[var(--text)] mb-1">Vocal TTS feedback volume: {textShift + 10}%</label>
                  <input 
                    type="range" 
                    min="-10" 
                    max="15" 
                    value={textShift} 
                    onChange={(e) => setTextShift(parseInt(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer" 
                  />
                </div>
              </div>
            </div>

            <div className="text-[8px] text-center border-t border-[var(--border)] pt-3 uppercase tracking-widest text-[var(--muted)]">
              Industrial shelving spacing ratios and barcode sync feedback controls
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full relative z-10 pt-[72px] min-h-screen bg-[var(--bg)] pb-12">
      
      {/* ── RETURN NAVIGATION ── */}
      <div className="px-6 py-4 md:px-12 border-b border-[var(--border)] bg-[var(--bg3)] sticky top-[72px] z-20 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors cursor-pointer focus:outline-none"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </button>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
          UI/UX CASE STUDY // {project.title.toUpperCase()}
        </span>
      </div>

      {/* ── CASE STUDY HERO ── */}
      <section className="px-6 py-12 md:px-12 md:py-20 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto">
          
          {/* Detailed top meta block */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-b border-[var(--border)] mb-12">
            <div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-1">Role</div>
              <div className="text-sm font-sans font-medium text-[var(--text)]">{project.role}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-1">Duration</div>
              <div className="text-sm font-sans font-medium text-[var(--text)]">{project.duration}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-1">Platform</div>
              <div className="text-sm font-sans font-medium text-[var(--text)]">{project.platform}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-1">Tools</div>
              <div className="text-sm font-sans font-medium text-[var(--text)]">{project.tools.join(' · ')}</div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-5xl md:text-6xl text-[var(--text)] tracking-tight mb-4">
              {project.title}
            </h1>
            <p className="font-sans text-base md:text-lg text-[var(--accent)] max-w-3xl leading-relaxed mb-6 font-medium">
              {project.subtitle} · {meta.solutionTitle}
            </p>
            {projectId === 'grid-studies' && (
              <div className="mb-6 p-4 rounded bg-orange-500/5 border border-orange-500/20 max-w-3xl flex items-start gap-3">
                <span className="text-lg leading-none">🏆</span>
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider font-bold text-[#f97316] mb-0.5">
                    Protothon 2026 Submission Case Study
                  </h4>
                  <p className="font-sans text-xs text-[var(--muted)] leading-relaxed">
                    This project was designed, prototyped, and submitted to <strong>Protothon 2026</strong>, a premier UI/UX and active interface engineering competition held in <strong>May 2026</strong>. It received high commendation for its offline-first data synchronization, dense visual grid design, and accessible multi-modal audio logs designed for heavy industrial depots.
                  </p>
                </div>
              </div>
            )}
          </motion.div>

        </div>
      </section>

      {/* ── STEPPED PROGRESS CAROUSEL ── */}
      <section className="px-6 py-12 md:px-12 border-b border-[var(--border)] bg-[var(--bg2)]">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-2">
                <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                <span>INTERACTIVE CHRONOLOGY</span>
              </div>
              <h2 className="font-serif text-2.5xl md:text-3.5xl font-medium text-[var(--text)]">
                The Practical Design Process
              </h2>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text)] rounded-sm cursor-pointer"
                aria-label="Previous iteration step"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs text-[var(--muted)] tracking-wider">
                {String(carouselIdx + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
              </span>
              <button 
                onClick={handleNext}
                className="w-10 h-10 border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text)] rounded-sm cursor-pointer"
                aria-label="Next iteration step"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Stepper Slide Panel with touch-drag swipe gesture */}
          <motion.div 
            className="border border-[var(--border)] bg-[var(--bg3)] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 cursor-grab active:cursor-grabbing select-none"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(event, info) => {
              const swipeThreshold = 55;
              if (info.offset.x < -swipeThreshold) {
                handleNext();
              } else if (info.offset.x > swipeThreshold) {
                handlePrev();
              }
            }}
          >
            
            {/* Left Column: Interactive procedurally rendered component */}
            <div className="w-full min-h-[260px] md:min-h-[320px] bg-[var(--bg2)] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[var(--border)] p-4 pointer-events-auto">
              {renderInteractiveSandbox()}
            </div>

            {/* Right Column: Step Copywriting */}
            <div className="p-8 md:p-12 flex flex-col justify-center pointer-events-none">
              <span className="text-xs font-mono font-semibold text-[var(--accent)] mb-3 uppercase">
                {meta.process[carouselIdx]?.step || 'ST_00'} // LAB STAGE
              </span>
              <h3 className="font-serif text-2.5xl text-[var(--text)] mb-4 select-none">
                {meta.process[carouselIdx]?.title || 'Designing Wireframes'}
              </h3>
              <p className="font-sans text-xs md:text-sm text-[var(--muted)] leading-relaxed mb-6 select-none">
                {meta.process[carouselIdx]?.desc || 'Mapping key interactive pathways.'}
              </p>
              <div className="text-[10px] font-mono text-[var(--muted)] p-3 border border-dashed border-[var(--border)] bg-[var(--bg)] rounded-sm select-none">
                📌 CASE STUDY FINDING: User validation proves that structural clarity beats decorative noise under all circumstances, resulting in higher confidence and efficiency scores.
              </div>
            </div>

          </motion.div>

          {/* Dots Indicator */}
          <div className="flex gap-2 justify-center mt-6">
            {meta.process.map((step, idx) => (
              <button 
                key={idx}
                onClick={() => setCarouselIdx(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${idx === carouselIdx ? 'w-10 bg-[var(--accent)]' : 'w-4 bg-[var(--border)]'}`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* ── LO-FI SCHEMATIC WIREFRAMES SECTION ── */}
      <LoFiWireframeSection projectId={projectId} />

      {/* ── HI-FIDELITY INTERACTIVE PRODUCT SHOWCASE SECTION ── */}
      <HiFiProductShowcase projectId={projectId} />

      {/* ── HIGH-FIDELITY SCREEN BLUEPRINTS (PICTURE PLACEHOLDERS) ── */}
      <section className="snap-start snap-always px-6 py-16 md:px-12 md:py-20 border-b border-[var(--border)] bg-[var(--bg3)]">
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-2">
                <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
                <span>INTERACTIVE DESIGN BLUEPRINTS</span>
              </div>
              <h2 className="font-serif text-2.5xl md:text-3.5xl font-medium text-[var(--text)]">
                High-Fidelity Project Captures
              </h2>
            </div>
            <p className="text-[10px] font-mono text-[var(--muted)] uppercase tracking-wider mt-2 md:mt-0">
              [3 Visual boards mapped to strict layout guidelines]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Board 1 */}
            <div className="border border-[var(--border)] bg-[var(--bg)] p-6 rounded-sm flex flex-col justify-between h-[300px] relative overflow-hidden group">
              <div className="font-mono text-[8px] text-[var(--muted)] flex justify-between items-center mb-4">
                <span>BOARD_01 // VECTOR SYSTEMS</span>
                <span>AA_PASS //</span>
              </div>
              <div className="my-auto flex flex-col items-center justify-center p-4">
                {renderBlueprintBoard(0)}
              </div>
              <div className="mt-4 font-sans">
                <h4 className="font-serif text-sm font-medium text-[var(--text)]">{getBlueprintMeta(0).title}</h4>
                <p className="text-[9px] font-mono text-[var(--muted)] leading-relaxed mt-1 uppercase tracking-wider">{getBlueprintMeta(0).desc}</p>
              </div>
            </div>

            {/* Board 2 */}
            <div className="border border-[var(--border)] bg-[var(--bg)] p-6 rounded-sm flex flex-col justify-between h-[300px] relative overflow-hidden group">
              <div className="font-mono text-[8px] text-[var(--muted)] flex justify-between items-center mb-4">
                <span>BOARD_02 // LAYOUT SPECS</span>
                <span>SCALE_V1 //</span>
              </div>
              <div className="my-auto flex flex-col items-center justify-center p-4">
                {renderBlueprintBoard(1)}
              </div>
              <div className="mt-4 font-sans">
                <h4 className="font-serif text-sm font-medium text-[var(--text)]">{getBlueprintMeta(1).title}</h4>
                <p className="text-[9px] font-mono text-[var(--muted)] leading-relaxed mt-1 uppercase tracking-wider">{getBlueprintMeta(1).desc}</p>
              </div>
            </div>

            {/* Board 3 */}
            <div className="border border-[var(--border)] bg-[var(--bg)] p-6 rounded-sm flex flex-col justify-between h-[300px] relative overflow-hidden group">
              <div className="font-mono text-[8px] text-[var(--muted)] flex justify-between items-center mb-4">
                <span>BOARD_03 // FLOW NODES</span>
                <span>SYNC_OK //</span>
              </div>
              <div className="my-auto flex flex-col items-center justify-center p-4">
                {renderBlueprintBoard(2)}
              </div>
              <div className="mt-4 font-sans">
                <h4 className="font-serif text-sm font-medium text-[var(--text)]">{getBlueprintMeta(2).title}</h4>
                <p className="text-[9px] font-mono text-[var(--muted)] leading-relaxed mt-1 uppercase tracking-wider">{getBlueprintMeta(2).desc}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="px-6 py-16 md:px-12 md:py-24 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-4 space-y-8">
            <div>
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-2">The Problem</div>
              <p className="text-xs md:text-sm text-[var(--text)] leading-relaxed">
                {meta.problem}
              </p>
            </div>
            <div className="border-t border-[var(--border)] pt-6">
              <div className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mb-2">Primary Goal</div>
              <p className="text-xs md:text-sm text-[var(--text)] leading-relaxed">
                {meta.goal}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif text-2xl md:text-4.5xl text-[var(--text)]">
              {meta.solutionTitle}
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {meta.solutionDesc}
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Through physical prototypes, user journey workshops at the National Institute of Design, and extreme constraints testing, we proved we can deliver elegant, highly interactive and high-need solutions without high visual noise.
            </p>
          </div>

        </div>
      </section>

      {/* ── PROBLEM QUOTE CALLOUT ── */}
      <section className="px-6 py-12 md:px-12 md:py-16 border-b border-[var(--border)] bg-[var(--bg3)] text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-[10px] font-mono tracking-widest text-[var(--accent)] mb-4">CRITICAL DESIGN STATEMENT</div>
          <blockquote className="font-serif text-xl md:text-3.5xl italic text-[var(--text)] leading-relaxed font-light">
            "{meta.accentQuote}"
          </blockquote>
        </div>
      </section>

      {/* ── RESEARCH & INSIGHTS ── */}
      <section className="px-6 py-16 md:px-12 md:py-24 border-b border-[var(--border)] bg-[var(--bg2)]">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-12">
            <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-[var(--muted)] mb-2">
              <span className="w-1.5 h-[1px] bg-[var(--muted)]" />
              <span>PRIMARY METRIC SYNTHESIS</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4.5xl text-[var(--text)]">
              Core Quantitative Findings
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {meta.customStats.map((ins, idx) => (
              <div key={idx} className="p-6 bg-[var(--bg3)] border border-[var(--border)] rounded-sm flex flex-col justify-between">
                <div>
                  <span className="font-serif text-4xl font-bold text-[var(--accent)] block mb-1">
                    {ins.stat}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text)]">
                    {ins.text}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed mt-4">
                  {ins.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* reset navigation CTA */}
      <section className="px-6 py-16 md:px-12 text-center bg-[var(--bg)] border-b border-[var(--border)]">
        <button
          onClick={onBack}
          className="text-xs uppercase font-semibold font-sans tracking-widest px-8 py-3.5 border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)] hover:bg-[rgba(32,145,145,0.04)] transition-all cursor-pointer"
        >
          ← Explore Other Case Studies
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-6 md:px-12 flex flex-wrap gap-4 items-center justify-between bg-[var(--bg3)] text-[10px] text-[var(--muted)] font-mono">
        <div>ANISHKA GUPTA — PORTFOLIO '26</div>
        <div>© 2026 · CREATIVE & RESEARCH · ALL RIGHTS RESERVED</div>
      </footer>

    </div>
  );
}


// ==========================================
// FILE: App.tsx
// ==========================================

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('portcall');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Initialize theme choice from localStorage or system defaults
  useEffect(() => {
    const savedTheme = localStorage.getItem('anishka_theme_mode');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  // Monitor scroll progress globally
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    // Trigger once on page/route loaded as well
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleToggleTheme = () => {
    // Add smooth temporary scaling/transition flash prevention class
    document.body.classList.add('theme-transitioning');
    
    setIsDark((prev) => {
      const nextVal = !prev;
      const themeVal = nextVal ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', themeVal);
      localStorage.setItem('anishka_theme_mode', themeVal);
      return nextVal;
    });

    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 400);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Special direct deep-link to Case Studies from home or work pages
  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setCurrentPage('casestudy');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <HomeView 
              onNavigate={handleNavigate} 
              onSelectProject={handleSelectProject} 
            />
          </motion.div>
        );
      case 'work':
        return (
          <motion.div
            key="work"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <WorkView onSelectProject={handleSelectProject} />
          </motion.div>
        );
      case 'casestudy':
        return (
          <motion.div
            key="casestudy"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <CaseStudyView 
              projectId={selectedProjectId}
              onBack={() => handleNavigate('work')} 
            />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <AboutView />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ContactView />
          </motion.div>
        );
      default:
        return (
          <div className="pt-24 min-h-screen text-center flex flex-col items-center justify-center font-mono">
            <span>PARAMETER_ROUTE_ERROR // REDIRECT_HOME</span>
            <button 
              onClick={() => handleNavigate('home')}
              className="mt-4 px-4 py-2 border border-[var(--border)] uppercase"
            >
              Reset Terminal
            </button>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] overflow-hidden transition-colors duration-300">
      
      {/* Immersive Scroll Progress Ribbon (At the absolute top, above navigation tab) */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[var(--border)] z-[100]">
        <div 
          className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 1. Trailing spring cursor */}
      <Cursor />

      {/* 2. Abstract non-overlapping background keywords */}
      {currentPage !== 'home' && <BgDoodles />}

      {/* 3. Header panel */}
      <Navbar 
        currentPage={currentPage} 
        isDark={isDark} 
        onNavigate={handleNavigate} 
        onToggleTheme={handleToggleTheme} 
      />

      {/* 4. Animated Content core */}
      <main className="w-full relative z-10">
        <AnimatePresence mode="wait">
          {renderActiveView()}
        </AnimatePresence>
      </main>

      {/* 5. Clean global coordinate metrics overlay (decorating with humility, representing design canvas boundaries) */}
      <div className="fixed bottom-3 right-4 z-40 hidden sm:flex items-center gap-3 font-mono text-[8px] text-[var(--muted)] opacity-60">
        <span className="tracking-widest">NID_PORTFOLIO_CANV_SYS</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent2)]" />
        <span className="uppercase">{currentPage === 'casestudy' ? 'case_study' : currentPage}_mode</span>
      </div>

    </div>
  );
}


// ==========================================
// FILE: main.tsx
// ==========================================


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
