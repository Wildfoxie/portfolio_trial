/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, User, ShieldAlert, Wifi, Sliders, Play, RotateCcw, 
  Map, Server, Layers, HelpCircle, Activity, Heart, Trash2, 
  Check, Volume2, Search, PlusCircle, AlertTriangle, Disc
} from "lucide-react";

interface InteractiveSectionProps {
  projectId: string;
}

// ─────────────────────────────────────────────────────────────
// 1. LO-FI WIREFRAMES WITH INTERACTIVE SPEC HOTSPOTS
// ─────────────────────────────────────────────────────────────
export function LoFiWireframeSection({ projectId }: InteractiveSectionProps) {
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
export function HiFiProductShowcase({ projectId }: InteractiveSectionProps) {
  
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
