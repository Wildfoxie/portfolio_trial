/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import BgDoodles from './components/BgDoodles';
import HomeView from './components/HomeView';
import WorkView from './components/WorkView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import CaseStudyView from './components/CaseStudyView';

export default function App() {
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
