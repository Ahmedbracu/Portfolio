"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';
import { usePortfolio } from '../../components/PortfolioContext';

const ACCORDION_ITEMS = [
  {
    code: '+01',
    title: 'SYSTEMS OVER TEMPLATES',
    detail:
      'Every interface is engineered as a cohesive visual system with intentional grids, high-contrast typography, and zero generic template bloat.',
  },
  {
    code: '+02',
    title: 'PERFORMANCE FIRST ARCHITECTURE',
    detail:
      'Hardware-accelerated Framer Motion choreography, clean DOM trees, and zero layout shift across desktop and mobile viewports.',
  },
  {
    code: '+03',
    title: 'TACTILE MICRO-INTERACTIONS',
    detail:
      'Subtle audio telemetry, spotlight depth, and responsive feedback that make digital products feel responsive and physical.',
  },
  {
    code: '+04',
    title: 'PRODUCTION & EDGE RIGOR',
    detail:
      'Modular TypeScript, React/Next.js architecture, accessible semantics, and automated Vercel edge deployments built to scale.',
  },
];

export default function AboutPage() {
  const { playClick, playHover } = usePortfolio();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <PageTransition>
      <div className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 pb-6 border-b border-white/10"
        >
          <div className="font-mono text-[11px] text-[#FF2A2A] uppercase tracking-[0.22em] mb-2 flex items-center gap-2">
            <span>+04</span>
            <span className="w-6 h-[1px] bg-[#FF2A2A]" />
            <span>ENGINEER PROFILE & PHILOSOPHY</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[1.02] tracking-tight text-[#F5F5F3]">
            ABOUT <span className="text-[#FF2A2A]">AHMED</span>
          </h1>
        </motion.div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-5 space-y-6">
            <motion.h2
              initial={{ opacity: 0.25 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-white leading-[1.04]"
            >
              I BUILD DIGITAL EXPERIENCES WITH A FOCUS ON{' '}
              <span className="text-[#FF2A2A]">DESIGN, INTERACTION</span> AND DETAIL.
            </motion.h2>

            <SpotlightCard className="p-5 font-mono text-xs text-white/60 space-y-2.5 rounded">
              <div className="relative z-10 space-y-2.5">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>NAME</span>
                  <span className="text-white font-bold">AHMED ABU BAKAR</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>LOCATION</span>
                  <span className="text-white">DHAKA, BANGLADESH</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>PRIMARY ROLE</span>
                  <span className="text-[#FF2A2A] font-bold">CREATIVE DEVELOPER</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>VENTURE</span>
                  <span className="text-[#22D3EE]">HASHARC STUDIO</span>
                </div>
                <div className="flex justify-between">
                  <span>SPECIALIZATION</span>
                  <span className="text-white">FRONTEND & DIGITAL UI</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-7 space-y-6 font-sans text-base sm:text-lg text-[#9A9DA6] leading-relaxed">
            <p>
              I am a creative developer with a passion for constructing high-contrast visual interfaces, dark industrial layouts, and lightning-fast web architecture. My work operates at the intersection of editorial art direction and precision frontend software engineering.
            </p>
            <p>
              Rather than relying on generic AI templates or bloated libraries, I treat every project as a bespoke digital engine, crafted line by line using modern web standards, tactile micro-interactions, clean layout grids, and performance-first codebases.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 font-mono text-xs">
              <SpotlightCard className="p-5 rounded">
                <div className="relative z-10">
                  <span className="text-[#22D3EE] font-bold block mb-2">// DESIGN DIRECTIVES</span>
                  <p className="text-white/75 text-xs leading-relaxed">
                    Sharp typography, high contrast, non-symmetrical grids, subtle telemetry accents, and dark monochrome palettes.
                  </p>
                </div>
              </SpotlightCard>
              <SpotlightCard className="p-5 rounded">
                <div className="relative z-10">
                  <span className="text-[#FF2A2A] font-bold block mb-2">// ENGINEERING STANDARDS</span>
                  <p className="text-white/75 text-xs leading-relaxed">
                    React architecture, Next.js optimization, responsive breakpoints, clean accessibility, and zero layout shift.
                  </p>
                </div>
              </SpotlightCard>
            </div>

            <div className="pt-4 flex flex-wrap gap-3 font-mono text-xs">
              <Link
                href="/work"
                onClick={playClick}
                onMouseEnter={playHover}
                className="px-5 py-3 bg-[#FF2A2A] text-white font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-all flex items-center gap-2"
              >
                <span>EXPLORE WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/capabilities"
                onClick={playClick}
                onMouseEnter={playHover}
                className="px-5 py-3 bg-[#141418] border border-white/20 text-white font-bold uppercase tracking-[0.18em] hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-all flex items-center gap-2"
              >
                <span>VIEW CAPABILITIES</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Video-Style Sticky Process / Principles Cards (00:25-00:29) */}
        <div className="pt-12 border-t border-white/10">
          <div className="font-mono text-[11px] text-[#FF2A2A] uppercase tracking-[0.22em] mb-6 flex items-center gap-2">
            <span>// OPERATING PRINCIPLES</span>
          </div>

          <div className="space-y-4">
            {ACCORDION_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-[#111114] border border-white/10 hover:border-[#FF2A2A]/50 transition-colors p-5 sm:p-7 rounded"
                >
                  <button
                    onClick={() => {
                      playClick();
                      setOpenIndex(isOpen ? null : idx);
                    }}
                    onMouseEnter={playHover}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                      <span className="font-display text-3xl sm:text-4xl text-[#FF2A2A] leading-none">
                        {item.code.replace('+', '')}
                      </span>
                      <span
                        className={`font-display text-2xl sm:text-4xl uppercase leading-[1.04] tracking-tight transition-colors ${
                          isOpen ? 'text-[#FF2A2A]' : 'text-white group-hover:text-[#FF2A2A]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-white/60 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#FF2A2A]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 sm:pl-14 max-w-3xl font-sans text-sm sm:text-base text-[#9A9DA6] leading-relaxed">
                          {item.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
