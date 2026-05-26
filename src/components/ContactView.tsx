/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, CheckCircle, ArrowUpRight, Send, AlertTriangle } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const socialLinks = [
    { name: 'LinkedIn', handle: '@anishkagupta', url: 'www.linkedin.com/in/anishka-g-6997b32b2' },
    { name: 'Behance', handle: '@anishkagupta', url: 'https://www.behance.net/anishkagupta4' },
    { name: 'Dribbble', handle: '@anishkagupta', url: 'https://dribbble.com' },
    { name: 'Instagram', handle: '@terribleterrorgonecute', url: 'https://www.instagram.com/terribleterrorgonecute/' },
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
                Whether you have an upcoming user-research project, seek a meticulous visual design intern, or simply want to debate pixel thresholds, I make it a point to response in 24 hours.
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
                anishkagupta@yahoo.com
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
                      placeholder="Name"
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
                      placeholder="xyz@institute.com"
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
        <div>ANISHKA GUPTA - PORTFOLIO '26</div>
        <div>© 2026 · CREATIVE & RESEARCH · ALL RIGHTS RESERVED</div>
      </footer>

    </div>
  );
}
