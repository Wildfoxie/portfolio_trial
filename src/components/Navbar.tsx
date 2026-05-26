/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import agLogo from '../imgs/AG_logo.png';

interface NavbarProps {
  currentPage: string;
  isDark: boolean;
  onNavigate: (page: string) => void;
  onToggleTheme: () => void;
}

export default function Navbar({ currentPage, isDark, onNavigate, onToggleTheme }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-5 bg-[var(--nav-bg)] border-b border-[var(--border)] backdrop-blur-md transition-all duration-300">
      
      {/* Brand logo */}
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center gap-3 font-serif text-lg tracking-wide text-[var(--text)] hover:opacity-85 transition-opacity duration-200 focus:outline-none cursor-pointer"
      >
        {/* Custom procedural design student vector logo representing geometry & scale (AG initials inside coordinates) */}
        <div className="w-8 h-8 relative flex items-center justify-center border border-[var(--border)] bg-[var(--bg3)] overflow-hidden">
          <img src={agLogo} alt="AG Logo" className="absolute top-0 left-0 w-full h-full object-cover opacity-100 transition-opacity duration-500 hover:opacity-10" />
          <svg className="w-full h-full p-1 text-[var(--accent)] opacity-0 transition-opacity hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" >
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
