/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import caniferaWorkview from '../imgs/canifera_workpage.png';

interface WorkViewProps {
  onSelectProject: (id: string) => void;
}

export default function WorkView({ onSelectProject }: WorkViewProps) {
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
            <div className="w-11/12 max-w-[210px] bg-[var(--bg)] border border-[var(--border)] p-3 rounded font-mono text-[8px] text-[var(--muted)] space-y-2 opacity-20 transition-opacity hover:opacity-100 duration-300">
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
            <img src={caniferaWorkview} alt="canifera" className="w-full h-full object-cover opacity-90 hover:opacity-45 transition-opacity duration-300" />
            {/* <svg className="w-12 h-12 text-[var(--accent2)] opacity-10 transition-opacity hover:opacity-100 duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 2L12 22M2 12H22M12 12C12 12 15 9 17 12C19 15 12 22 12 22C12 22 5 15 7 12C9 9 12 12 12 12Z" />
            </svg> */}
            <div className="absolute bottom-2 left-3 font-serif italic text-[10px] text-[var(--muted)]"></div>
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
