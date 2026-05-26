/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, BookOpen, Globe, Quote, HelpCircle } from 'lucide-react';
import { TIMELINE, INTERESTS } from '../data';
// import caniferaWorkpage from '../imgs/canifera_workpage.png';
import potraitImage from '../imgs/poster_potrait.jpeg';
import profileImage from '../imgs/poster_potrait.jpeg';


export default function AboutView() {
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
            <div className="flex justify-between p-2 font-mono text-[9px] text-[var(--muted)]">
              <span>BIOMETRIC_MODEL_AXIS // 0.1</span>
              <span>INDEX: NID_2024_01</span>
            </div>

            {/* Structured/Artistic cross-fade viewport */}
            <div className="my-auto flex flex-col items-center justify-center relative w-full h-[240px] md:h-[380px]">
              {/* Portrait Card - Image + Coordinates Overlay */}
              <motion.div 
                onMouseEnter={() => setIsProfileHovered(true)}
                onMouseLeave={() => setIsProfileHovered(false)}
                className="relative w-64 h-250 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center shadow-lg overflow-hidden cursor-pointer"
              >
                {/* Portrait Image - Always Visible, Opacity Changes on Hover */}
                <motion.img 
                  src={potraitImage} 
                  alt="Portrait" 
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  animate={{ opacity: isProfileHovered ? 0.15 : 1 }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* SVG Coordinates - Overlay, Visible when Image Opacity Reduces */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ opacity: isProfileHovered ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                    <svg 
                      className="w-32 h-32 text-[var(--accent)] relative z-10" 
                      viewBox="0 0 100 100" 
                      fill="none"
                    >
                      <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.8" />
                      <path d="M22,82 C32,68 42,66 50,66 C58,66 68,68 78,82" stroke="currentColor" strokeWidth="1" />
                      <circle cx="50" cy="44" r="16" stroke="currentColor" strokeWidth="1" />
                      <path d="M50,28 L50,60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 1" />
                      <path d="M34,44 L66,44" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 1" />
                      <circle cx="50" cy="44" r="2" fill="currentColor" />
                    </svg>

                    <div className="absolute bottom-20 bg-[var(--bg3)] border border-[var(--border)] px-2 py-0.5 text-[8px] font-mono rounded text-[var(--accent)] shadow-sm uppercase tracking-wider z-20">
                      PORTRAIT // ACTIVE
                    </div>
                </motion.div>
              </motion.div>
              <span className="text-[9px] uppercase font-mono tracking-widest text-[var(--muted)] mt-4">Hover to reveal coordinates</span>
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
              Hi, I'm Anishka - an active, curious designer currently completing my first year as a Bachelor of Design student at the National Institute of Design. I occupy the overlaps where analytical systems and structural human-empathy meet.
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
