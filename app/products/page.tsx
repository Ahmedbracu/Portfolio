"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { SECONDARY_PROJECTS } from '../../data/portfolio';
import { usePortfolio } from '../../components/PortfolioContext';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';

const CATEGORIES = ['ALL', 'WEB', 'MOBILE', 'AI'];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const { playClick, playHover } = usePortfolio();

  const filteredSecondary =
    activeCategory === 'ALL'
      ? SECONDARY_PROJECTS
      : SECONDARY_PROJECTS.filter((p) => p.type.toUpperCase().includes(activeCategory));

  return (
    <PageTransition>
      <div className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-6"
        >
          <div>
            <div className="font-mono text-[11px] text-[#FF2A2A] uppercase tracking-[0.22em] mb-2 flex items-center gap-2">
              <span>+03</span>
              <span className="w-6 h-[1px] bg-[#FF2A2A]" />
              <span>MOBILE & ACCESSIBILITY PRODUCTS</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[1.02] tracking-tight text-[#F5F5F3]">
              DIGITAL <span className="text-[#FF2A2A]">PRODUCTS</span>
            </h1>
          </div>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap gap-1 font-mono text-xs bg-[#111114] p-1.5 rounded-sm border border-white/10">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playClick();
                    setActiveCategory(cat);
                  }}
                  onMouseEnter={playHover}
                  className={`relative px-3.5 py-1.5 rounded-sm uppercase transition-colors tracking-[0.14em] ${
                    active ? 'text-white font-bold' : 'text-[#7A7D85] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="product-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 bg-[#FF2A2A] rounded-sm -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredSecondary.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between group rounded">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between font-mono text-xs text-white/40 mb-4">
                      <span className="text-[#FF2A2A] font-bold">+{proj.number}</span>
                      <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-sm text-[10px] uppercase tracking-wider text-[#22D3EE]">
                        {proj.type}
                      </span>
                    </div>

                    {proj.imageSrc && (
                      <div className="w-full h-52 sm:h-60 mb-5 overflow-hidden rounded-sm border border-white/10 bg-black/40 relative">
                        <img
                          src={proj.imageSrc}
                          alt={proj.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-transparent" />
                      </div>
                    )}

                    <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white group-hover:text-[#FF2A2A] transition-colors mb-1.5">
                      {proj.title}
                    </h2>
                    <p className="font-mono text-[11px] text-[#7A7D85] mb-3 uppercase tracking-[0.16em]">
                      {proj.category}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-[#9A9DA6] leading-relaxed mb-5">
                      {proj.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-[10px]">
                      {proj.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-[#0B0B0D] border border-white/10 text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/projects/${proj.id}`}
                        onClick={playClick}
                        onMouseEnter={playHover}
                        className="py-2.5 bg-[#141418] border border-white/15 text-white hover:border-[#FF2A2A] hover:text-[#FF2A2A] transition-all font-mono text-xs uppercase font-bold flex items-center justify-center space-x-1.5"
                      >
                        <span>DETAILS</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        onMouseEnter={playHover}
                        className="py-2.5 bg-white text-black hover:bg-[#FF2A2A] hover:text-white transition-all font-mono text-xs uppercase font-bold flex items-center justify-center space-x-1.5"
                      >
                        <span>CASE STUDY</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageTransition>
  );
}
