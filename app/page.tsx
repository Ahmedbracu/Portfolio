"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Terminal, MapPin } from 'lucide-react';
import { Lottie } from 'lottie-react';
import { PRIMARY_PROJECTS } from '../data/portfolio';
import { usePortfolio } from '../components/PortfolioContext';
import { PageTransition } from '../components/PageTransition';

const animaBotAnimation = '/assets/animation.json';

const MANIFESTO_LINES = [
  { prefix: 'DESIGNING STRUCTURED INTERFACES', emphasis: 'BUILT FOR SCALE.' },
  { prefix: 'WHERE EDITORIAL DIRECTION', emphasis: 'MEETS PRECISION CODE.' },
  { prefix: 'ZERO GENERIC TEMPLATES', emphasis: 'OR BLOATED LIBRARIES.' },
  { prefix: 'CRAFTED LINE BY LINE', emphasis: 'FOR REAL-WORLD IMPACT.' },
];

export default function HomePage() {
  const { dhakaTime, playClick, playHover, setTerminalOpen, setHistory } = usePortfolio();
  const botRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const [activeLine, setActiveLine] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const botY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yearY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.75', 'end 0.65'],
  });

  useEffect(() => {
    return manifestoProgress.on('change', (v) => {
      const idx = Math.min(MANIFESTO_LINES.length - 1, Math.floor(v * MANIFESTO_LINES.length));
      setActiveLine(Math.max(0, idx));
    });
  }, [manifestoProgress]);

  // Inline media cycling preview
  useEffect(() => {
    const interval = setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % PRIMARY_PROJECTS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  // 3D mouse-tracking tilt on ANIMA core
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
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      if (botRef.current) {
        const rotateX = currentY * -34;
        const rotateY = currentX * 34;
        botRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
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

  const currentProject = PRIMARY_PROJECTS[cycleIdx];

  return (
    <PageTransition>
      {/* HERO VIEWPORT */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100vh-3.5rem)] pt-24 sm:pt-28 pb-12 flex flex-col justify-between px-4 sm:px-6 md:px-8 max-w-7xl mx-auto overflow-hidden"
      >
        {/* Top Metadata Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] text-[#7A7D85] tracking-[0.2em] uppercase border-b border-white/10 pb-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 bg-[#FF2A2A] shadow-[0_0_8px_#FF2A2A]" />
            <span className="text-[#F5F5F3] font-bold">CREATIVE DEVELOPER</span>
            <span className="hidden sm:inline text-white/25">//</span>
            <span className="hidden sm:inline">SYSTEM ARCHITECTURE</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#FF2A2A]" />
              DHAKA, BD
            </span>
            <span className="hidden sm:inline text-[#22D3EE]">
              {dhakaTime || '12:00:00'} [UTC+6]
            </span>
          </div>
        </motion.div>

        {/* Massive Display Lockup + Stacked 20/27 Column */}
        <div className="my-auto py-6 sm:py-8 relative">
          {/* Duotone Lighting Split behind Hero */}
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-20 blur-[110px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
          />
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-25 blur-[120px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, #FF2A2A 0%, transparent 70%)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left/Center: Display Lockup + Editorial White Card + Cycling Thumbnail */}
            <motion.div style={{ y: titleY }} className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display uppercase text-[4.2rem] xs:text-[5rem] sm:text-[6.8rem] md:text-[8.2rem] xl:text-[9.2rem] leading-[1.03] tracking-tight text-[#F5F5F3] select-none"
              >
                <span className="block bg-gradient-to-r from-[#E0F7FF] via-[#F5F5F3] to-[#F5F5F3]/85 bg-clip-text text-transparent">
                  AHMED
                </span>
                <span className="block text-[#F5F5F3]">
                  ABU{' '}
                  <span className="text-[#FF2A2A] drop-shadow-[0_0_32px_rgba(255,42,42,0.35)]">
                    BAKAR
                  </span>
                </span>
              </motion.h1>

              {/* 3-Column Micro-Labels */}
              <div className="mt-4 mb-7 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] tracking-[0.22em] text-[#7A7D85] uppercase">
                <span>FRONTEND ENGINEERING</span>
                <span>EDITORIAL UI/UX</span>
                <span>DESIGN SYSTEMS</span>
              </div>

              {/* Video-style White Editorial Box + Arrow + Cycling Square Preview */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="flex flex-col sm:flex-row items-start sm:items-end gap-5"
              >
                <div className="bg-[#F5F5F3] text-[#0B0B0D] p-4 sm:p-5 max-w-xs shadow-2xl">
                  <p className="font-mono text-[11px] sm:text-xs font-bold uppercase leading-relaxed tracking-wide">
                    DESIGNING STRUCTURED INTERFACES WHERE VISUAL SYSTEMS AND PRECISION SOFTWARE ENGINEERING MEET.
                  </p>
                </div>

                {/* Arrow + Inline Cycling Thumbnail */}
                <Link
                  href="/work"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="group flex flex-col items-start gap-2"
                >
                  <span className="font-mono text-xs text-white/70 group-hover:text-[#FF2A2A] transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    <span className="text-[10px] tracking-[0.2em] uppercase">
                      {currentProject.title}
                    </span>
                  </span>
                  <div className="relative w-20 h-20 overflow-hidden bg-black border border-white/20 group-hover:border-[#FF2A2A] transition-colors shadow-xl">
                    <AnimatePresence mode="wait">
                      {currentProject.imageSrc && (
                        <motion.img
                          key={currentProject.id}
                          src={currentProject.imageSrc}
                          alt={currentProject.title}
                          initial={{ opacity: 0, scale: 1.12 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.35 }}
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </Link>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36 }}
                className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs"
              >
                <Link
                  href="/work"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="px-6 py-3.5 bg-[#FF2A2A] text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,42,0.28)]"
                >
                  <span>SELECTED WORK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="px-6 py-3.5 bg-[#141418] border border-white/20 text-white font-bold uppercase tracking-[0.2em] hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-all flex items-center gap-2"
                >
                  <span>START PROJECT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => {
                    playClick();
                    setTerminalOpen(true);
                  }}
                  onMouseEnter={playHover}
                  className="px-4 py-3.5 border border-white/15 text-white/60 hover:text-white hover:border-[#22D3EE]/60 font-mono text-xs uppercase transition-all hidden sm:flex items-center gap-2"
                >
                  <Terminal className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>CONSOLE [⌘K]</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Right: 3D ANIMA Core + Stacked 20/27 Column */}
            <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-5">
              <motion.div
                style={{ y: botY }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="hidden sm:block relative"
              >
                <div
                  ref={botRef}
                  className="cursor-pointer will-change-transform relative"
                  onClick={() => {
                    playClick();
                    setTerminalOpen(true);
                    setHistory((prev) => [
                      ...prev,
                      {
                        type: 'sys',
                        text: "ANIMA SYSTEM: Console ready. Type 'goto work' or 'help' to navigate.",
                      },
                    ]);
                  }}
                  title="Click to open System Console"
                >
                  <Lottie
                    src={animaBotAnimation}
                    className="w-56 h-56 xl:w-68 xl:h-68 opacity-90 hover:opacity-100 transition-opacity drop-shadow-[0_0_35px_rgba(255,42,42,0.22)]"
                    loop={true}
                    autoplay={true}
                  />
                </div>
              </motion.div>

              {/* Stacked Two-Line Numeric Year Anchor (20 / 27) */}
              <motion.div
                style={{ y: yearY }}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex flex-col items-end font-display text-6xl xl:text-7xl leading-[1.02] select-none border-l border-white/10 pl-5"
              >
                <span className="text-[#22D3EE]/55">20</span>
                <span className="text-[#FF2A2A]">27</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="pt-5 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]"
        >
          <div>
            <span className="text-[#7A7D85] block text-[9px] mb-0.5">CORE FOCUS</span>
            <span className="text-white font-semibold">Creative Frontend</span>
          </div>
          <div>
            <span className="text-[#7A7D85] block text-[9px] mb-0.5">PRIMARY STACK</span>
            <span className="text-white font-semibold">React / Next.js / TS</span>
          </div>
          <div>
            <span className="text-[#7A7D85] block text-[9px] mb-0.5">VENTURE</span>
            <span className="text-white font-semibold">HASHARC Studio</span>
          </div>
          <Link
            href="/contact"
            onClick={playClick}
            onMouseEnter={playHover}
            className="group text-left md:text-right"
          >
            <span className="text-[#7A7D85] block text-[9px] mb-0.5">STATUS</span>
            <span className="text-[#FF2A2A] font-bold group-hover:text-white transition-colors inline-flex items-center gap-1">
              AVAILABLE 2027 <ArrowUpRight className="w-3 h-3" />
            </span>
          </Link>
        </motion.div>
      </section>

      {/* SCROLL-SCRUBBED PROGRESSIVE LINE ILLUMINATION BAND (matching 00:08-00:14) */}
      <section
        ref={manifestoRef}
        className="border-t border-white/10 bg-[#08080A] py-24 sm:py-32 px-4 sm:px-6 md:px-8"
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="font-mono text-[11px] tracking-[0.25em] text-[#FF2A2A] uppercase mb-10 flex items-center justify-center gap-3">
            <span>+01</span>
            <span className="w-8 h-[1px] bg-[#FF2A2A]" />
            <span>THE APPROACH</span>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {MANIFESTO_LINES.map((line, idx) => {
              const isHighlighted = idx <= activeLine;
              return (
                <div
                  key={line.prefix}
                  className={`font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.16em] transition-all duration-500 ${
                    isHighlighted ? 'opacity-100 scale-100' : 'opacity-25 scale-[0.98]'
                  }`}
                >
                  <span className="text-[#F5F5F3]">— {line.prefix} </span>
                  <span className={isHighlighted ? 'text-[#FF2A2A] font-bold' : 'text-[#7A7D85]'}>
                    {line.emphasis}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Boxed Takeaway (matching 00:12-00:14) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
            className="mt-12 inline-block bg-[#F5F5F3] text-[#0B0B0D] px-6 sm:px-10 py-3.5 sm:py-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] shadow-2xl"
          >
            DESIGN. BUILD. DEPLOY.
          </motion.div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 font-mono text-xs">
            <Link
              href="/work"
              onClick={playClick}
              onMouseEnter={playHover}
              className="px-6 py-3.5 bg-[#FF2A2A] text-white font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-colors"
            >
              VIEW SELECTED WORK
            </Link>
            <Link
              href="/about"
              onClick={playClick}
              onMouseEnter={playHover}
              className="px-6 py-3.5 border border-white/20 text-white font-bold uppercase tracking-[0.18em] hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-colors"
            >
              MORE ABOUT ME
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
