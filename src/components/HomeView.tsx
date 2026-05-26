/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, MoveRight, ArrowUpRight, Ship } from 'lucide-react';
import { PROJECTS, SKILLS } from '../data';
import WordDoodle from './WordDoodle';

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

export default function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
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
