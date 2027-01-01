"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CornerDownRight, Layers, Shield, Sparkles, Cpu } from 'lucide-react';
import { CAPABILITIES } from '../../data/portfolio';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';
import { usePortfolio } from '../../components/PortfolioContext';

const TELEMETRY_METRICS = [
  { label: 'UI ENGINEERING', value: 98 },
  { label: 'INTERACTION & MOTION', value: 94 },
  { label: 'PRODUCT THINKING', value: 88 },
  { label: 'EDGE DEPLOYMENT & PERF', value: 92 },
];

const STAGE_ICONS = [Cpu, Layers, Sparkles, Shield];

export default function CapabilitiesPage() {
  const { playClick, playHover } = usePortfolio();
  const [activeIdx, setActiveIdx] = useState(0);

  const activeCap = CAPABILITIES[activeIdx];
  const ActiveIcon = STAGE_ICONS[activeIdx % STAGE_ICONS.length];

  return (
    <PageTransition>
      <div className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-4"
        >
          <div>
            <div className="font-mono text-[11px] text-[#FF2A2A] uppercase tracking-[0.22em] mb-2 flex items-center gap-2">
              <span>+05</span>
              <span className="w-6 h-[1px] bg-[#FF2A2A]" />
              <span>TECHNICAL DOMAINS & CAPABILITIES</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[1.02] tracking-tight text-[#F5F5F3]">
              SYSTEM <span className="text-[#FF2A2A]">CAPABILITIES</span>
            </h1>
          </div>
          <div className="font-mono text-[11px] text-[#7A7D85] text-left md:text-right uppercase tracking-[0.16em]">
            <span>STATUS: OPTIMAL</span>
            <span className="block text-[#22D3EE] mt-0.5">4 CORE DISCIPLINES</span>
          </div>
        </motion.div>

        {/* Interactive Video-Style Service Selector + Right Visual Stage (00:18-00:24) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              {CAPABILITIES.map((cap, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={cap.code}
                    onClick={() => {
                      playClick();
                      setActiveIdx(idx);
                    }}
                    onMouseEnter={() => {
                      playHover();
                      setActiveIdx(idx);
                    }}
                    className={`w-full text-left py-2.5 flex items-center gap-3 transition-all ${
                      isSelected ? 'text-white translate-x-1' : 'text-white/30 hover:text-white/70'
                    }`}
                  >
                    {isSelected && <CornerDownRight className="w-5 h-5 text-[#FF2A2A] shrink-0" />}
                    <span className="font-display text-3xl sm:text-4xl md:text-5xl uppercase leading-[1.02] tracking-tight">
                      {cap.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Description Box */}
            <div className="p-5 bg-[#111114] border border-white/10 space-y-4">
              <p className="font-sans text-sm text-[#9A9DA6] leading-relaxed">
                {activeCap.description}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-[#7A7D85] uppercase tracking-[0.16em]">
                <span>DISCIPLINE +{activeCap.code}</span>
                <span className="text-[#22D3EE]">© 2027</span>
              </div>
            </div>
          </div>

          {/* Right Animated Visual Stage */}
          <div className="lg:col-span-6">
            <SpotlightCard className="h-full min-h-[340px] p-8 flex flex-col justify-between rounded relative overflow-hidden">
              {/* Cyan-to-Crimson stage glow */}
              <div
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full opacity-25 blur-[90px] pointer-events-none"
                style={{ background: 'radial-gradient(circle, #FF2A2A 0%, #22D3EE 60%, transparent 100%)' }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCap.code}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                  className="relative z-10 flex flex-col justify-between h-full gap-8"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="px-2.5 py-1 bg-[#0B0B0D] border border-white/15 text-[#FF2A2A] font-bold">
                      +{activeCap.code} // ACTIVE MODULE
                    </span>
                    <span className="text-[#22D3EE] uppercase tracking-wider">
                      {activeCap.subtitle}
                    </span>
                  </div>

                  {/* Center Glowing Emblem */}
                  <div className="my-auto flex flex-col items-center justify-center py-6">
                    <div className="w-24 h-24 rounded-2xl bg-[#0B0B0D] border border-white/20 flex items-center justify-center shadow-[0_0_45px_rgba(255,42,42,0.22)]">
                      <ActiveIcon className="w-10 h-10 text-[#F5F5F3]" />
                    </div>
                    <div className="mt-5 font-display text-2xl sm:text-3xl uppercase tracking-tight text-white text-center">
                      {activeCap.title}
                    </div>
                  </div>

                  {/* Stack Pills */}
                  <div>
                    <span className="font-mono text-[10px] text-[#7A7D85] uppercase block mb-2.5 tracking-[0.18em]">
                      // SPECIFICATION STACK
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeCap.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 bg-[#0B0B0D] border border-white/15 text-white/85 font-mono text-xs"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>

        {/* Animated Telemetry Bars (Cyan-to-Crimson Duotone) */}
        <SpotlightCard className="p-6 sm:p-8 rounded mb-12">
          <div className="relative z-10">
            <div className="font-mono text-xs text-[#22D3EE] uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
              <span>// CAPABILITY TELEMETRY</span>
              <span className="text-white/40">BENCHMARK 2027</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TELEMETRY_METRICS.map((metric, idx) => (
                <div key={metric.label} className="space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-white/85 font-semibold tracking-wider">{metric.label}</span>
                    <span className="text-[#FF2A2A] font-bold">{metric.value}%</span>
                  </div>
                  <div className="h-2 bg-[#1A1A20] rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-gradient-to-r from-[#22D3EE] to-[#FF2A2A] rounded-full shadow-[0_0_12px_rgba(255,42,42,0.4)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* CTA Footer Banner */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-mono text-xs text-[#7A7D85] uppercase tracking-[0.16em]">
            HAVE A PROJECT THAT NEEDS THIS STACK?
          </div>
          <Link
            href="/contact"
            onClick={playClick}
            onMouseEnter={playHover}
            className="px-6 py-3.5 bg-[#FF2A2A] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center gap-2"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
