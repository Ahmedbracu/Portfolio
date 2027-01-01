"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../../data/portfolio';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';
import { StaggerContainer, StaggerItem } from '../../components/animations/StaggerChildren';
import { usePortfolio } from '../../components/PortfolioContext';

const TELEMETRY_METRICS = [
  { label: 'UI ENGINEERING', value: 98 },
  { label: 'INTERACTION & MOTION', value: 94 },
  { label: 'PRODUCT THINKING', value: 88 },
  { label: 'EDGE DEPLOYMENT & PERF', value: 92 },
];

export default function CapabilitiesPage() {
  const { playClick, playHover } = usePortfolio();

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
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.88] tracking-tight text-[#F5F5F3]">
              SYSTEM <span className="text-[#FF2A2A]">CAPABILITIES</span>
            </h1>
          </div>
          <div className="font-mono text-[11px] text-[#7A7D85] text-left md:text-right uppercase tracking-[0.16em]">
            <span>STATUS: OPTIMAL</span>
            <span className="block text-[#22D3EE] mt-0.5">4 CORE DISCIPLINES</span>
          </div>
        </motion.div>

        {/* Animated Telemetry Bars (Cyan-to-Crimson Duotone) */}
        <SpotlightCard className="p-6 sm:p-8 rounded mb-12">
          <div className="relative z-10">
            <div className="font-mono text-xs text-[#22D3EE] uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
              <span>// CAPABILITY TELEMETRY</span>
              <span className="text-white/40">BENCHMARK 2026</span>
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

        {/* Capabilities Matrix */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CAPABILITIES.map((cap) => (
            <StaggerItem key={cap.code}>
              <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between rounded">
                <div className="relative z-10">
                  <div className="flex items-center justify-between font-mono text-xs mb-4">
                    <span className="text-[#FF2A2A] font-bold">+{cap.code}</span>
                    <span className="text-[#7A7D85] uppercase tracking-[0.14em]">{cap.subtitle}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white mb-3">
                    {cap.title}
                  </h2>
                  <p className="font-sans text-sm text-[#9A9DA6] leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="relative z-10">
                  <span className="font-mono text-[10px] text-[#7A7D85] uppercase block mb-2.5 tracking-[0.18em]">
                    // SPECIFICATION STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {cap.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-[#141418] border border-white/10 hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-colors font-mono text-xs text-white/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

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
