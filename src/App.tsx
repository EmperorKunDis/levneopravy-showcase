/**
 * deskto p-ui Demo
 *
 * A macO ffffS-style desktop environment for React.
 */

import React from 'react';
import { Desktop } from './';
import type { DesktopConfig } from './';

/* ==========================================================================
   COMPONENTS
   ========================================================================== */

function AboutMe() {
  return (
    <div className="h-full bg-white overflow-auto text-zinc-800">
      {/* Hero Section */}
      <div className="p-8 bg-gradient-to-br from-[#6A0572] to-[#0E75B6] text-white">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-2xl">
            <svg className="w-14 h-14 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Martin Švanda</h1>
            <p className="text-blue-100 font-medium opacity-90">CEO, CTO & Majitel Praut s.r.o.</p>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <section>
          <h2 className="text-sm font-bold text-[#6A0572] uppercase tracking-wider mb-4">Vize</h2>
          <p className="text-zinc-600 leading-relaxed text-lg italic">
            "Transformovat firmy pomocí AI automatizace tak, aby zůstaly konkurenceschopné v moderním světě."
          </p>
        </section>

        <section>
          <h2 className="text-sm font-bold text-[#6A0572] uppercase tracking-wider mb-4">Digitální Stopa</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'LinkedIn', url: 'https://www.linkedin.com/in/martin-kundis-svanda-b8491a264/' },
              { label: 'GitHub', url: 'https://github.com/EmperorKunDis' },
              { label: 'Itch.io', url: 'https://emperorkundis.itch.io/' },
              { label: 'Portfolio', url: 'https://martin-svanda-portfolio.vercel.app/' },
            ].map(link => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3 rounded-xl text-xs font-bold border border-zinc-200 bg-zinc-50 hover:bg-white hover:shadow-md transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function EmptyTerminal() {
  return (
    <div className="h-full bg-black text-white font-mono p-4">
      <div className="flex items-center">
        <span className="text-[#0E75B6] font-bold">martin@praut:</span>
        <span className="text-[#6A0572] font-bold">~</span>
        <span className="text-white">$</span>
        <span className="ml-2 w-2 h-5 bg-white animate-pulse"></span>
      </div>
    </div>
  );
}

/* ==========================================================================
   ICONS
   ========================================================================== */

const PrautIcon = () => (
  <div className="w-14 h-14 bg-gradient-to-br from-[#6A0572] to-[#0E75B6] rounded-xl flex items-center justify-center shadow-lg border border-white/10">
    <span className="text-white font-black text-2xl">P</span>
  </div>
);

const UserIcon = () => (
  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg border border-zinc-200 text-[#6A0572]">
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  </div>
);

const GithubIcon = () => (
  <div className="w-14 h-14 bg-zinc-900 rounded-xl flex items-center justify-center shadow-lg border border-zinc-800">
    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  </div>
);

const TerminalIcon = () => (
  <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center shadow-lg border border-zinc-700">
    <svg className="w-8 h-8 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  </div>
);

/* ==========================================================================
   CONFIG
   ========================================================================== */

const demoConfig: DesktopConfig = {
  windows: [
    {
      id: 'praut',
      type: 'browser',
      title: 'www.praut.cz',
      icon: <span className="text-blue-500 font-bold">P</span>,
      url: 'https://www.praut.cz',
      showReloadButton: true,
      openMaximized: true,
    },
    {
      id: 'about',
      type: 'app',
      title: 'Martin Švanda',
      icon: <UserIcon />,
      component: AboutMe,
      dimensions: {
        responsive: false, width: '450px', height: '550px', initialX: 50, initialY: 40,
      },
    },
    {
      id: 'github',
      type: 'browser',
      title: 'GitHub @EmperorKunDis',
      icon: <GithubIcon />,
      url: 'https://github.com/EmperorKunDis',
      showReloadButton: true,
      openMaximized: false,
    },
    {
      id: 'terminal',
      type: 'app',
      title: 'Terminal (praut-os)',
      icon: <TerminalIcon />,
      component: EmptyTerminal,
      dimensions: {
        responsive: false, width: '600px', height: '400px', initialX: 50, initialY: 400,
      },
    },
  ],
  icons: [
    { id: 'praut-icon', windowId: 'praut', icon: <PrautIcon />, label: 'PRAUT.cz' },
    { id: 'about-icon', windowId: 'about', icon: <UserIcon />, label: 'O mně' },
    { id: 'github-icon', windowId: 'github', icon: <GithubIcon />, label: 'GitHub' },
    { id: 'terminal-icon', windowId: 'terminal', icon: <TerminalIcon />, label: 'Terminál' },
  ],
  darkBackground: {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1920',
    size: 'cover',
    position: 'center',
  },
  lightBackground: {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1920',
    size: 'cover',
    position: 'center',
  },
  iconLayout: {
    startPosition: 'top-left', direction: 'vertical', gap: 8, padding: 16,
  },
  autoOpenWindow: 'praut',
};

/* ==========================================================================
   APP
   ========================================================================== */

export default function App() {
  return <Desktop config={demoConfig} />;
}
