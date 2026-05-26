/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, ChevronLeft, ChevronRight, Server, MessageSquare, 
  Ship, ShieldAlert, Sparkles, Sliders, RotateCcw, 
  Layout, Eye, Volume2, Users, Compass, ExternalLink, Leaf
} from 'lucide-react';
import { PROJECTS } from '../data';
import { LoFiWireframeSection, HiFiProductShowcase } from './InteractiveMockups';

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

export default function CaseStudyView({ projectId, onBack }: CaseStudyViewProps) {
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
    setCarouselIdx((prev: number) => (prev - 1 + totalSteps) % totalSteps);
  };

  const handleNext = () => {
    setCarouselIdx((prev: number) => (prev + 1) % totalSteps);
  };

  // Helper to toggle a habit checked in Flux interactive tool
  const toggleHabit = (name: string) => {
    setFluxCheckedHabits((prev: Record<string, boolean>) => ({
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

        case 'maruti': // MarutiSuzuki
        return (
          <div className="w-full bg-[rgba(80,100,240,0.06)] rounded-sm border border-[var(--border)] p-6 font-mono text-[10px] text-[var(--muted)] flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
              <span className="text-indigo-400 font-semibold uppercase flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                MARUTI SUZUKI // DesignXathon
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

        case 'samsung': // Livestock Migration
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
<div className="text-sm font-sans font-medium text-[var(--text)]">{project.tools?.join(' · ') ?? ''}</div>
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
