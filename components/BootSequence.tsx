"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 1100; // 1.1s smooth preloader
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out progress
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => onComplete(), 620);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={exiting ? { y: '-100%', opacity: 0.9 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-[#0B0B0D] flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none"
    >
      {/* Top Metadata */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-[0.22em] text-white/50 uppercase">
        <span className="text-[#F5F5F3] font-bold">AHMED ABU BAKAR</span>
        <span>DHAKA // 2027</span>
      </div>

      {/* Center Editorial Counter */}
      <div className="max-w-7xl w-full mx-auto my-auto flex flex-col items-start">
        <div className="font-mono text-[10px] tracking-[0.25em] text-[#22D3EE] uppercase mb-2">
          LOADING PORTFOLIO
        </div>
        <div className="font-display text-7xl sm:text-9xl leading-none tracking-tight text-[#F5F5F3]">
          {String(progress).padStart(2, '0')}
          <span className="text-[#FF2A2A]">%</span>
        </div>
        {/* Razor-thin progress bar */}
        <div className="w-full max-w-md h-[2px] bg-white/10 mt-6 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#22D3EE] to-[#FF2A2A] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
        <span>CREATIVE DEVELOPER</span>
        <button
          onClick={onComplete}
          className="hover:text-[#FF2A2A] transition-colors uppercase"
        >
          SKIP
        </button>
      </div>
    </motion.div>
  );
}
