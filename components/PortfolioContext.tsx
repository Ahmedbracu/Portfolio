"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Project, TerminalEntry } from '../data/portfolio';

interface PortfolioContextValue {
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  showGrid: boolean;
  setShowGrid: React.Dispatch<React.SetStateAction<boolean>>;
  terminalOpen: boolean;
  setTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedProject: Project | null;
  setSelectedProject: React.Dispatch<React.SetStateAction<Project | null>>;
  history: TerminalEntry[];
  setHistory: React.Dispatch<React.SetStateAction<TerminalEntry[]>>;
  dhakaTime: string;
  playClick: () => void;
  playHover: () => void;
  systemStatus: 'ONLINE' | 'SYNCING';
  triggerSyncPulse: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dhakaTime, setDhakaTime] = useState('');
  const [systemStatus, setSystemStatus] = useState<'ONLINE' | 'SYNCING'>('ONLINE');
  const [history, setHistory] = useState<TerminalEntry[]>([
    { type: 'sys', text: 'AHMED ABU BAKAR // SYSTEM CONSOLE v2026.08' },
    { type: 'sys', text: 'Type "help" to list all available system diagnostics.' }
  ]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Dhaka',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      setDhakaTime(new Intl.DateTimeFormat([], options).format(now));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setTerminalOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio context fallback
    }
  }, [soundEnabled]);

  const playHover = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.02);
    } catch {
      // Audio context fallback
    }
  }, [soundEnabled]);

  const triggerSyncPulse = useCallback(() => {
    setSystemStatus('SYNCING');
    setTimeout(() => setSystemStatus('ONLINE'), 550);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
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
        dhakaTime,
        playClick,
        playHover,
        systemStatus,
        triggerSyncPulse,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
