"use client";
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  X,
  ExternalLink,
  Volume2,
  VolumeX,
  Sliders,
  Home,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import { PRIMARY_PROJECTS, TerminalEntry } from '../data/portfolio';
import { BootSequence } from './BootSequence';
import { usePortfolio } from './PortfolioContext';

const NAV_ITEMS = [
  { index: '+01', label: 'HOME', href: '/' },
  { index: '+02', label: 'WORK', href: '/work' },
  { index: '+03', label: 'PRODUCTS', href: '/products' },
  { index: '+04', label: 'ABOUT', href: '/about' },
  { index: '+05', label: 'CAPABILITIES', href: '/capabilities' },
  { index: '+06', label: 'CONTACT', href: '/contact' },
];

const MonochromeContourBackdrop = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${currentX * -24}px, ${currentY * -24}px, 0)`;
      }
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const contourPaths = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const y = 80 + i * 95;
        const amp = 45 + (i % 3) * 25;
        return `M -100 ${y} Q 350 ${y - amp} 750 ${y} T 1600 ${y}`;
      }),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cyan-to-Crimson Duotone Ambient Halation */}
      <div
        className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full opacity-[0.09] blur-[140px]"
        style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
      />
      <div
        className="absolute -top-20 -right-24 w-[620px] h-[620px] rounded-full opacity-[0.12] blur-[150px]"
        style={{ background: 'radial-gradient(circle, #FF2A2A 0%, transparent 70%)' }}
      />

      {/* Animated Monochrome Contour Waves */}
      <div ref={containerRef} className="absolute inset-[-40px] opacity-[0.05] will-change-transform">
        <svg viewBox="0 0 1440 960" className="w-full h-full" preserveAspectRatio="none">
          {contourPaths.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={idx % 2 === 0 ? '1.2' : '0.6'}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    soundEnabled,
    setSoundEnabled,
    showGrid,
    setShowGrid,
    terminalOpen,
    setTerminalOpen,
    selectedProject,
    setSelectedProject,
    history,
    setHistory,
    playClick,
    playHover,
    systemStatus,
    triggerSyncPulse,
  } = usePortfolio();

  const [booting, setBooting] = useState(false);
  const [menuOverlayOpen, setMenuOverlayOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const hasBooted = sessionStorage.getItem('portfolio_booted');
      if (!hasBooted) {
        setBooting(true);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    setBooting(false);
    try {
      sessionStorage.setItem('portfolio_booted', 'true');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    triggerSyncPulse();
    setMenuOverlayOpen(false);
  }, [pathname, triggerSyncPulse]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOverlayOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const raw = commandInput.trim();
      const cmd = raw.toLowerCase();
      if (!cmd) return;

      const newHistory: TerminalEntry[] = [...history, { type: 'user', text: `> ${raw}` }];

      if (cmd.startsWith('goto ')) {
        const target = cmd.replace('goto ', '').trim();
        const match = NAV_ITEMS.find(
          (n) =>
            n.label.toLowerCase() === target ||
            n.href === `/${target}` ||
            (target === 'home' && n.href === '/')
        );
        if (match) {
          newHistory.push({ type: 'sys', text: `NAVIGATING TO ${match.label} (${match.href})...` });
          setHistory(newHistory);
          setCommandInput('');
          router.push(match.href);
          setTimeout(() => setTerminalOpen(false), 350);
          return;
        } else {
          newHistory.push({
            type: 'error',
            text: `Unknown route "${target}". Try: home, work, products, about, capabilities, contact.`,
          });
        }
      } else {
        switch (cmd) {
          case 'help':
            newHistory.push({
              type: 'sys',
              text: 'AVAILABLE COMMANDS:\n  goto <page> - Navigate (home, work, products, about, capabilities, contact)\n  projects    - List primary web systems\n  skills      - Display technical capabilities\n  contact     - Output communication protocols\n  about       - Output engineer background\n  clear       - Clear system terminal output',
            });
            break;
          case 'projects':
            PRIMARY_PROJECTS.forEach((p) => {
              newHistory.push({
                type: 'sys',
                text: `[${p.number}] ${p.title} (${p.year}) - ${p.category}\n    URL: ${p.href}`,
              });
            });
            break;
          case 'skills':
            newHistory.push({
              type: 'sys',
              text: 'CORE STACK: React, Next.js, TypeScript, Tailwind CSS, REST, Framer Motion, Vercel Pipelines, Web Graphics.',
            });
            break;
          case 'contact':
            newHistory.push({
              type: 'sys',
              text: 'EMAIL: ahmed.abubakar.dev@gmail.com\nBEHANCE: https://www.behance.net/ahmedabubakar16\nGITHUB: https://github.com/ahmedabubakar16',
            });
            break;
          case 'about':
            newHistory.push({
              type: 'sys',
              text: 'AHMED ABU BAKAR // Creative Developer based in Dhaka, Bangladesh.',
            });
            break;
          case 'clear':
            setHistory([]);
            setCommandInput('');
            return;
          default:
            newHistory.push({
              type: 'error',
              text: `Command not recognized: "${cmd}". Type "help" for valid diagnostics.`,
            });
        }
      }

      setHistory(newHistory);
      setCommandInput('');
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F5F5F3] font-sans selection:bg-[#FF2A2A] selection:text-white relative overflow-x-hidden">
      {booting && <BootSequence onComplete={handleBootComplete} />}
      <MonochromeContourBackdrop />

      {/* Subtle Architectural Grid Overlay */}
      {showGrid && (
        <div
          className="fixed inset-0 pointer-events-none z-0 opacity-[0.028]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      )}

      {/* Subtle Film Grain Surface Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.08] film-grain" />

      {/* Persistent System Status Pill */}
      <div className="fixed bottom-4 right-4 z-40 font-mono text-[10px] flex items-center gap-2 px-3 py-1.5 bg-[#111114]/90 backdrop-blur-md border border-white/10 rounded shadow-xl">
        {systemStatus === 'ONLINE' ? (
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A2A] animate-ping" />
        )}
        <span className="text-white/60 tracking-[0.2em] uppercase">
          {systemStatus === 'ONLINE' ? 'SYS // ONLINE' : 'SYNCING'}
        </span>
      </div>

      {/* Editorial Top Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0D]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.75)]'
            : 'bg-[#0B0B0D]/50 backdrop-blur-md py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo -> Home */}
          <Link
            href="/"
            onClick={playClick}
            onMouseEnter={playHover}
            className="group flex items-center space-x-2.5 text-[#F5F5F3] font-mono tracking-[0.18em] text-[11px] sm:text-xs uppercase shrink-0"
          >
            <span className="w-7 h-7 bg-[#141418] border border-white/15 flex items-center justify-center font-bold text-[#FF2A2A] group-hover:bg-[#FF2A2A] group-hover:text-white group-hover:border-[#FF2A2A] transition-all duration-300">
              AB
            </span>
            <span className="hidden sm:inline font-bold group-hover:text-[#FF2A2A] transition-colors">
              AHMED ABU BAKAR
            </span>
          </Link>

          {/* Desktop Inline Nav with HOME Button & Sliding Active Pill */}
          <nav className="hidden md:flex items-center space-x-1 font-mono text-[11px] tracking-[0.15em]">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className={`relative px-3 py-1.5 rounded-sm transition-colors flex items-center gap-1.5 uppercase ${
                    active ? 'text-white font-bold' : 'text-[#7A7D85] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FF2A2A] rounded-sm -z-0 shadow-[0_0_20px_rgba(255,42,42,0.35)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.href === '/' && <Home className="w-3 h-3" />}
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Utility Controls & Full-Screen MENU Trigger */}
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => {
                playClick();
                setSoundEnabled(!soundEnabled);
              }}
              onMouseEnter={playHover}
              className="hidden sm:flex p-2 border border-white/10 hover:border-[#FF2A2A]/60 text-white/50 hover:text-white transition-all rounded-sm bg-[#111114]/70"
              title="Toggle Telemetry Audio"
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#22D3EE]" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => {
                playClick();
                setShowGrid(!showGrid);
              }}
              onMouseEnter={playHover}
              className={`hidden lg:flex p-2 border transition-all rounded-sm bg-[#111114]/70 ${
                showGrid ? 'border-white/25 text-white' : 'border-white/10 text-white/40'
              }`}
              title="Toggle Grid Overlay"
              aria-label="Toggle Grid"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                playClick();
                setTerminalOpen(true);
              }}
              onMouseEnter={playHover}
              className="hidden sm:flex p-2 border border-white/10 hover:border-[#FF2A2A]/60 text-white/50 hover:text-[#FF2A2A] transition-all rounded-sm bg-[#111114]/70"
              title="Open Command Console (Ctrl+K)"
              aria-label="Open Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                playClick();
                setMenuOverlayOpen(true);
              }}
              onMouseEnter={playHover}
              className="px-3.5 py-2 bg-[#141418] border border-white/20 hover:border-[#FF2A2A] hover:bg-[#FF2A2A] text-white font-mono text-[11px] font-bold tracking-[0.2em] uppercase transition-all rounded-sm"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial MENU Takeover Overlay */}
      <AnimatePresence>
        {menuOverlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-[#0B0B0D]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 md:p-14"
          >
            {/* Overlay Top Bar */}
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs tracking-[0.2em]">
              <span className="text-white/50 uppercase">AHMED ABU BAKAR // NAVIGATION</span>
              <button
                onClick={() => {
                  playClick();
                  setMenuOverlayOpen(false);
                }}
                onMouseEnter={playHover}
                className="flex items-center gap-2 px-3 py-1.5 border border-white/20 hover:border-[#FF2A2A] hover:text-[#FF2A2A] text-white uppercase transition-colors"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Oversized Centered Display Links */}
            <nav className="max-w-5xl w-full mx-auto my-auto flex flex-col items-center justify-center space-y-2 sm:space-y-3">
              {NAV_ITEMS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-center"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        playClick();
                        setMenuOverlayOpen(false);
                      }}
                      onMouseEnter={playHover}
                      className={`group flex items-baseline gap-4 transition-all duration-200 ${
                        active ? 'text-[#FF2A2A]' : 'text-[#F5F5F3] hover:text-[#FF2A2A]'
                      }`}
                    >
                      <span className="font-mono text-xs sm:text-sm text-[#7A7D85] group-hover:text-[#FF2A2A] transition-colors">
                        {item.index}
                      </span>
                      <span className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.88] tracking-tight group-hover:translate-x-2 transition-transform duration-200">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Overlay Footer */}
            <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[11px] text-white/40 uppercase tracking-[0.18em]">
              <span>DHAKA, BANGLADESH // UTC+6</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setMenuOverlayOpen(false);
                    setTerminalOpen(true);
                  }}
                  className="hover:text-[#FF2A2A] transition-colors flex items-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CONSOLE [⌘K]</span>
                </button>
                <span>© 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 relative z-10">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-white/10 py-8 px-4 sm:px-6 md:px-8 bg-[#08080A] relative z-10 font-mono text-[11px] text-white/45 tracking-[0.15em]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center space-x-3 uppercase">
            <span className="font-bold text-white">AHMED ABU BAKAR</span>
            <span className="text-[#FF2A2A]">/</span>
            <span>© 2026 ALL RIGHTS RESERVED</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-[#FF2A2A] transition-colors ${
                  isActive(item.href) ? 'text-[#FF2A2A] font-bold' : 'text-white/45'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            onMouseEnter={playHover}
            className="flex items-center gap-2 text-white/60 hover:text-[#FF2A2A] transition-colors uppercase"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Interactive Project Specification Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111114] border border-[#FF2A2A]/50 w-full max-w-3xl rounded overflow-hidden max-h-[88vh] sm:max-h-[90vh] flex flex-col font-mono text-xs text-white my-auto shadow-2xl"
            >
              <div className="p-3.5 sm:p-4 bg-[#17171B] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2 truncate mr-2">
                  <span className="text-[#FF2A2A] font-bold">+{selectedProject.number}</span>
                  <span className="font-bold text-xs sm:text-sm uppercase truncate">
                    {selectedProject.title} // TECHNICAL SPECIFICATION
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 text-white/60 hover:text-white rounded hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 font-sans">
                <div>
                  <span className="font-mono text-[10px] text-[#FF2A2A] tracking-widest uppercase block mb-1">
                    PROJECT OVERVIEW
                  </span>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 bg-[#0B0B0D] border border-white/10">
                    <span className="text-white/40 block text-[10px]">CATEGORY</span>
                    <span className="text-white font-bold">{selectedProject.category}</span>
                  </div>
                  <div className="p-3 bg-[#0B0B0D] border border-white/10">
                    <span className="text-white/40 block text-[10px]">DEPLOYMENT YEAR</span>
                    <span className="text-white font-bold">{selectedProject.year}</span>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[10px] text-[#FF2A2A] tracking-widest uppercase block mb-2">
                    TECHNOLOGY STACK
                  </span>
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#17171B] border border-white/10 text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3 justify-between items-center font-mono">
                  <Link
                    href={`/projects/${selectedProject.id}`}
                    onClick={() => setSelectedProject(null)}
                    className="text-white/70 hover:text-[#FF2A2A] text-xs underline underline-offset-4 flex items-center gap-1"
                  >
                    <span>OPEN FULL CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={selectedProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#FF2A2A] text-white font-bold text-xs uppercase hover:bg-white hover:text-black transition-colors flex items-center space-x-1.5"
                  >
                    <span>OPEN LIVE SYSTEM</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Drawer Modal */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={() => setTerminalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0B0B0D] border border-[#FF2A2A]/50 w-full max-w-2xl rounded overflow-hidden flex flex-col font-mono text-xs shadow-2xl"
            >
              <div className="p-3 bg-[#141418] border-b border-white/10 flex items-center justify-between text-white/70">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-[#FF2A2A]" />
                  <span className="font-bold text-white text-xs">SYSTEM COMMAND CONSOLE</span>
                </div>
                <button
                  onClick={() => setTerminalOpen(false)}
                  className="text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 h-64 sm:h-80 overflow-y-auto space-y-2 text-white/80">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className={`whitespace-pre-wrap ${
                      item.type === 'user'
                        ? 'text-[#22D3EE] font-bold'
                        : item.type === 'error'
                        ? 'text-[#FF2A2A]'
                        : 'text-white/80'
                    }`}
                  >
                    {item.text}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <div className="p-3 bg-[#111114] border-t border-white/10 flex items-center space-x-2">
                <span className="text-[#FF2A2A] font-bold">&gt;</span>
                <input
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  onKeyDown={handleCommand}
                  placeholder="Type 'help', 'goto work', 'projects', 'skills', or 'clear'..."
                  className="bg-transparent border-none outline-none flex-1 text-white font-mono text-xs"
                  autoFocus
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
