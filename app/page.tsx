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
  { text: 'DESIGNING STRUCTURED INTERFACES.', accent: false },
  { text: 'WHERE VISUAL SYSTEMS MEET CODE.', accent: false },
  { text: 'PRECISION FRONTEND ARCHITECTURE.', accent: false },
  { text: 'BUILT LINE BY LINE FOR SPEED.', accent: true },
];

export default function HomePage() {
  const { dhakaTime, playClick, playHover, setTerminalOpen, setHistory } = usePortfolio();
  const botRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const botY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const yearY = useTransform(scrollYProgress, [0, 1], [0, 35]);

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

        {/* Massive Edge-to-Edge Display Lockup + Stacked 20/26 Column */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left/Center: Massive Condensed Lockup */}
            <motion.div style={{ y: titleY }} className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="font-mono text-[11px] tracking-[0.25em] text-[#22D3EE] uppercase mb-3 flex items-center gap-3"
              >
                <span>+00</span>
                <span className="w-8 h-[1px] bg-white/25" />
                <span className="text-white/70">FRONTEND & EDITORIAL UI</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-display uppercase text-[4.4rem] xs:text-[5.2rem] sm:text-[7.2rem] md:text-[8.8rem] xl:text-[10rem] leading-[0.84] tracking-tight text-[#F5F5F3] select-none"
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

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="mt-6 max-w-xl font-sans text-sm sm:text-base md:text-lg text-[#9A9DA6] leading-relaxed"
              >
                I design and build digital experiences where visual systems, dark editorial direction, interaction, and precision software engineering meet.
              </motion.p>

              {/* Inline Media Cycling Preview + Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6"
              >
                {/* Cycling Thumbnail Callout */}
                <Link
                  href="/work"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="group flex items-center gap-3 p-1.5 pr-4 bg-[#111114] border border-white/15 hover:border-[#FF2A2A] transition-all rounded-sm"
                >
                  <div className="relative w-12 h-12 overflow-hidden rounded-sm bg-black border border-white/10 shrink-0">
                    <AnimatePresence mode="wait">
                      {currentProject.imageSrc && (
                        <motion.img
                          key={currentProject.id}
                          src={currentProject.imageSrc}
                          alt={currentProject.title}
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.35 }}
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="font-mono text-[11px] leading-tight">
                    <span className="block text-[#7A7D85] text-[9px] tracking-[0.2em]">
                      SELECTED WORK
                    </span>
                    <span className="text-white font-bold group-hover:text-[#FF2A2A] transition-colors flex items-center gap-1.5">
                      {currentProject.title}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>

                <Link
                  href="/contact"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="px-6 py-3.5 bg-[#FF2A2A] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(255,42,42,0.28)]"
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

            {/* Right: Stacked 20/26 Column + 3D ANIMA Core */}
            <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-4">
              {/* Interactive ANIMA Bot with Duotone Glow */}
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
                    className="w-56 h-56 xl:w-72 xl:h-72 opacity-90 hover:opacity-100 transition-opacity drop-shadow-[0_0_35px_rgba(255,42,42,0.22)]"
                    loop={true}
                    autoplay={true}
                  />
                </div>
              </motion.div>

              {/* Stacked Two-Line Numeric Year Anchor (20 / 26) */}
              <motion.div
                style={{ y: yearY }}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex flex-col items-end font-display text-6xl xl:text-7xl leading-[0.82] text-white/15 select-none border-l border-white/10 pl-4"
              >
                <span className="text-[#22D3EE]/40">20</span>
                <span className="text-[#FF2A2A]/70">26</span>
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
              AVAILABLE 2026 <ArrowUpRight className="w-3 h-3" />
            </span>
          </Link>
        </motion.div>
      </section>

      {/* PROGRESSIVE ILLUMINATION EDITORIAL BAND */}
      <section className="border-t border-white/10 bg-[#08080A] py-20 sm:py-28 px-4 sm:px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="font-mono text-[11px] tracking-[0.25em] text-[#FF2A2A] uppercase mb-8 flex items-center gap-2">
            <span>+01</span>
            <span className="w-6 h-[1px] bg-[#FF2A2A]" />
            <span>THE PHILOSOPHY</span>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {MANIFESTO_LINES.map((line, idx) => (
              <motion.div
                key={line.text}
                initial={{ opacity: 0.18, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.8 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`font-display text-3xl sm:text-5xl md:text-6xl uppercase leading-[0.95] tracking-tight ${
                  line.accent ? 'text-[#FF2A2A]' : 'text-[#F5F5F3]'
                }`}
              >
                {line.text}
              </motion.div>
            ))}
          </div>

          {/* Boxed Takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55 }}
            className="mt-12 p-6 sm:p-8 bg-[#111114] border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#22D3EE] uppercase block mb-2">
                CORE DIRECTIVE
              </span>
              <div className="font-display text-2xl sm:text-4xl uppercase tracking-tight text-white">
                DESIGN. BUILD. <span className="text-[#FF2A2A]">DEPLOY.</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 font-mono text-xs">
              <Link
                href="/work"
                onClick={playClick}
                onMouseEnter={playHover}
                className="px-5 py-3 bg-white text-black font-bold uppercase tracking-[0.18em] hover:bg-[#FF2A2A] hover:text-white transition-colors"
              >
                EXPLORE WORK
              </Link>
              <Link
                href="/about"
                onClick={playClick}
                onMouseEnter={playHover}
                className="px-5 py-3 border border-white/20 text-white font-bold uppercase tracking-[0.18em] hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-colors"
              >
                ABOUT AHMED
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
