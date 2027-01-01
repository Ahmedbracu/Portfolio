"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, ExternalLink, Copy, Check, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';
import { usePortfolio } from '../../components/PortfolioContext';

const EMAIL = 'ahmed.abubakar.dev@gmail.com';

export default function ContactPage() {
  const { playClick, playHover } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [scope, setScope] = useState('Web Application');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback
    }
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    const subject = encodeURIComponent(`[PORTFOLIO INQUIRY] ${scope} — ${name || 'New Client'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nProject Scope: ${scope}\n\n${message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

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
            <span>+06</span>
            <span className="w-6 h-[1px] bg-[#FF2A2A]" />
            <span>INITIATE COLLABORATION</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl xl:text-9xl uppercase leading-[1.02] tracking-tight text-[#F5F5F3]">
            LET&apos;S <span className="text-[#FF2A2A]">TALK.</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#9A9DA6] max-w-2xl mt-5">
            Currently open for selected client projects, frontend engineering roles, design agency collaborations, and digital product consulting for 2027.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Transmission Form */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 rounded">
            <form onSubmit={handleSendMail} className="relative z-10 space-y-5 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-white/60">
                <span>// TRANSMISSION CONSOLE</span>
                <span className="text-[#22D3EE]">ENCRYPTION: ACTIVE</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-[#7A7D85] uppercase mb-1.5 tracking-wider">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full px-3.5 py-2.5 bg-[#0B0B0D] border border-white/15 focus:border-[#FF2A2A] outline-none text-white rounded-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#7A7D85] uppercase mb-1.5 tracking-wider">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#0B0B0D] border border-white/15 focus:border-[#FF2A2A] outline-none text-white rounded-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-[#7A7D85] uppercase mb-1.5 tracking-wider">
                  PROJECT SCOPE
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Web Application', 'UI/UX System', 'Startup MVP', 'Consulting'].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        playClick();
                        setScope(item);
                      }}
                      className={`px-3 py-1.5 border rounded-sm transition-all ${
                        scope === item
                          ? 'bg-[#FF2A2A] text-white font-bold border-[#FF2A2A]'
                          : 'bg-[#0B0B0D] border-white/15 text-white/70 hover:border-white/40'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-[#7A7D85] uppercase mb-1.5 tracking-wider">
                  MESSAGE / BRIEF
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your timeline, goals, and what we're building..."
                  className="w-full px-3.5 py-2.5 bg-[#0B0B0D] border border-white/15 focus:border-[#FF2A2A] outline-none text-white rounded-sm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                onMouseEnter={playHover}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#FF2A2A] text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>START PROJECT</span>
              </button>
            </form>
          </SpotlightCard>

          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5 font-mono text-xs">
            <SpotlightCard className="p-6 sm:p-8 rounded">
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 text-white/50">
                  <span>COMMUNICATION CHANNELS</span>
                  <span className="text-[#FF2A2A]">// DIRECT</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#141418] border border-white/10 hover:border-[#FF2A2A]/60 transition-all text-white">
                    <a
                      href={`mailto:${EMAIL}`}
                      onClick={playClick}
                      className="flex items-center space-x-3 truncate"
                    >
                      <Mail className="w-4 h-4 text-[#FF2A2A] shrink-0" />
                      <span className="truncate">{EMAIL}</span>
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      onMouseEnter={playHover}
                      className="ml-2 px-2.5 py-1 bg-white/5 hover:bg-[#FF2A2A] hover:text-white rounded-sm text-[10px] font-bold flex items-center gap-1 transition-colors shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3" /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> COPY
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href="https://www.behance.net/ahmedabubakar16"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="flex items-center justify-between p-3 bg-[#141418] border border-white/10 hover:border-[#FF2A2A]/60 transition-all text-white group"
                  >
                    <div className="flex items-center space-x-3">
                      <Globe className="w-4 h-4 text-[#22D3EE]" />
                      <span>BEHANCE</span>
                    </div>
                    <span className="text-white/40 group-hover:text-white transition-colors">
                      @ahmedabubakar16
                    </span>
                  </a>

                  <a
                    href="https://github.com/ahmedabubakar16"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="flex items-center justify-between p-3 bg-[#141418] border border-white/10 hover:border-[#FF2A2A]/60 transition-all text-white group"
                  >
                    <div className="flex items-center space-x-3">
                      <FaGithub className="w-4 h-4 text-[#22D3EE]" />
                      <span>GITHUB</span>
                    </div>
                    <span className="text-white/40 group-hover:text-white transition-colors">
                      github.com/ahmedabubakar16
                    </span>
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="flex items-center justify-between p-3 bg-[#141418] border border-white/10 hover:border-[#FF2A2A]/60 transition-all text-white group"
                  >
                    <div className="flex items-center space-x-3">
                      <FaLinkedin className="w-4 h-4 text-[#22D3EE]" />
                      <span>LINKEDIN</span>
                    </div>
                    <span className="text-white/40 group-hover:text-white transition-colors">
                      CONNECT
                    </span>
                  </a>
                </div>

                <div className="pt-2 flex items-center justify-between text-[10px] text-white/40 uppercase tracking-widest border-t border-white/10">
                  <span>RESPONSE TIME</span>
                  <span className="text-[#FF2A2A]">WITHIN 24 HOURS</span>
                </div>
              </div>
            </SpotlightCard>

            <a
              href="https://hasharc-studio-webapp.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              onMouseEnter={playHover}
              className="w-full p-4 bg-[#141418] border border-white/15 hover:border-[#FF2A2A] text-white hover:text-[#FF2A2A] transition-all flex items-center justify-between rounded"
            >
              <span className="font-bold uppercase tracking-[0.18em]">VISIT HASHARC STUDIO</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
