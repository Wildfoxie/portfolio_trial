/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Shuffle, LayoutGrid, Sparkles, Sliders } from 'lucide-react';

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

export default function WordDoodle({ onSelectProject, isBackground = false }: WordDoodleProps) {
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
