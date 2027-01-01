"use client";
import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Maximize2, ArrowUpRight } from 'lucide-react';
import { PRIMARY_PROJECTS, Project } from '../../data/portfolio';
import { usePortfolio } from '../../components/PortfolioContext';
import { PageTransition } from '../../components/PageTransition';
import { SpotlightCard } from '../../components/SpotlightCard';
import { FadeInSection } from '../../components/animations/FadeInSection';

const ParallaxProjectMockup = ({ project }: { project: Project }) => {
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  if (project.imageSrc && !imgError) {
    return (
      <div ref={cardRef}>
        <SpotlightCard className="w-full h-full min-h-[240px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[430px] rounded border border-white/10 group-hover:border-[#FF2A2A]/60">
          <div className="relative w-full h-full min-h-[240px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[430px] overflow-hidden">
            <motion.img
              style={{ y: imgY, scale: 1.06 }}
              src={project.imageSrc}
              alt={project.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.09]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-transparent to-black/25 pointer-events-none" />
            {/* Video-style Hover Marquee Ribbon + Floating Preview */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
              <div className="bg-[#F5F5F3] text-[#0B0B0D] py-1.5 overflow-hidden whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.25em] uppercase shadow-xl">
                <motion.div
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="inline-block"
                >
                  {`${project.title} • ${project.title} • ${project.title} • ${project.title} • ${project.title} • ${project.title} • `}
                </motion.div>
              </div>
            </div>
            <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 z-20 pointer-events-none">
              <span className="px-3 py-1 bg-[#F5F5F3] text-[#0B0B0D] font-mono text-[10px] font-bold uppercase tracking-[0.18em] shadow-lg">
                VIEW PROJECT →
              </span>
            </div>
            <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/80 backdrop-blur border border-white/15 font-mono text-[9px] text-[#22D3EE] rounded-sm uppercase tracking-[0.2em]">
              LIVE PREVIEW
            </div>
            {project.metrics && (
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 pointer-events-none">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 bg-black/75 backdrop-blur border border-white/10 font-mono text-[10px] text-white/85 rounded-sm"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
        </SpotlightCard>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full min-h-[240px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[430px] rounded flex flex-col justify-between overflow-hidden border border-white/15 transition-all duration-500 group-hover:border-[#FF2A2A]/60 shadow-2xl p-5"
      style={{ background: project.fallbackBg || '#111114' }}
    >
      <div className="font-mono text-xs text-[#FF2A2A] uppercase tracking-widest">
        {project.category}
      </div>
      <div className="my-auto">
        <h3 className="font-display text-4xl sm:text-6xl text-white uppercase">{project.title}</h3>
        <p className="font-sans text-xs sm:text-sm text-white/70 mt-2">{project.subtitle}</p>
      </div>
      <div className="font-mono text-[10px] text-white/50">{project.year}</div>
    </div>
  );
};

export default function WorkPage() {
  const { playClick, playHover, setSelectedProject } = usePortfolio();

  return (
    <PageTransition>
      <div className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-20 pb-6 border-b border-white/10 gap-4"
        >
          <div>
            <div className="font-mono text-[11px] text-[#FF2A2A] uppercase tracking-[0.22em] mb-2 flex items-center gap-2">
              <span>+02</span>
              <span className="w-6 h-[1px] bg-[#FF2A2A]" />
              <span>PRIMARY SYSTEM SHOWCASE</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[1.02] tracking-tight text-[#F5F5F3]">
              SELECTED <span className="text-[#FF2A2A]">WORK</span>
            </h1>
          </div>
          <div className="font-mono text-[11px] text-[#7A7D85] text-left md:text-right tracking-[0.16em] uppercase">
            <span>06 PRODUCTION WEBSITES</span>
            <span className="block text-[#22D3EE] mt-0.5">LIVE DEPLOYMENTS ACTIVE</span>
          </div>
        </motion.div>

        {/* Projects Showcase */}
        <div className="space-y-20 sm:space-y-28">
          {PRIMARY_PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <FadeInSection key={project.id} delay={0.04}>
                <div className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                  {/* Text Block */}
                  <div className={`lg:col-span-5 space-y-4 sm:space-y-5 ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center space-x-3 font-mono text-xs tracking-[0.18em]">
                      <span className="text-[#FF2A2A] font-bold">+{project.number}</span>
                      <span className="text-white/30">//</span>
                      <span className="text-[#7A7D85] uppercase text-[10px] sm:text-xs">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[1.02] text-white group-hover:text-[#FF2A2A] transition-colors">
                        {project.title}
                      </h2>
                      <p className="font-mono text-[11px] text-[#7A7D85] mt-2 uppercase tracking-[0.16em]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="font-sans text-sm sm:text-base text-[#9A9DA6] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] sm:text-[11px]">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#141418] border border-white/10 text-white/80 uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 font-mono text-xs">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        onMouseEnter={playHover}
                        className="px-5 py-3 bg-[#FF2A2A] text-white font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-black transition-all flex items-center space-x-2"
                      >
                        <span>LAUNCH SYSTEM</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => {
                          playClick();
                          setSelectedProject(project);
                        }}
                        onMouseEnter={playHover}
                        className="px-4 py-3 border border-white/15 text-white/75 hover:text-white uppercase hover:border-[#FF2A2A] transition-all flex items-center space-x-2"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#22D3EE]" />
                        <span>TECH SPEC</span>
                      </button>

                      <Link
                        href={`/projects/${project.id}`}
                        onClick={playClick}
                        onMouseEnter={playHover}
                        className="px-3 py-3 text-[#7A7D85] hover:text-[#FF2A2A] uppercase transition-colors flex items-center gap-1"
                      >
                        <span>CASE STUDY</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Parallax Visual */}
                  <div className={`lg:col-span-7 ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      className="block cursor-pointer"
                    >
                      <ParallaxProjectMockup project={project} />
                    </a>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>

        {/* HASHARC Studio Venture Section */}
        <FadeInSection className="mt-24 sm:mt-32 pt-16 border-t border-white/10">
          <div className="mb-10 pb-6 border-b border-white/10">
            <div className="font-mono text-[11px] text-[#22D3EE] uppercase tracking-[0.22em] mb-2 flex items-center gap-2">
              <span>+07</span>
              <span className="w-6 h-[1px] bg-[#22D3EE]" />
              <span>VENTURE & STARTUP INITIATIVE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-white">
              HASHARC <span className="text-[#FF2A2A]">STUDIO</span>
            </h2>
          </div>

          <SpotlightCard className="p-6 sm:p-10 rounded">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
              <div className="space-y-6">
                <p className="font-sans text-base sm:text-lg text-[#9A9DA6] leading-relaxed">
                  A showcase of full-stack digital products, web applications, and interactive platforms engineered by Ahmed Abu Bakar at his startup <strong className="text-white">HASHARC Studio</strong> and collaborative initiatives, focusing on functional usability and clean UI design.
                </p>

                <div className="flex flex-wrap gap-2 pt-2 font-mono text-[10px] sm:text-xs">
                  {['React', 'Tailwind', 'Vercel Pipeline', 'Studio API'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#141418] border border-white/10 text-white/80 uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="https://hasharc-studio-webapp.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="inline-flex px-6 py-4 bg-white text-black font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#FF2A2A] hover:text-white transition-all items-center space-x-3"
                  >
                    <span>VISIT HASHARC STUDIO</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0B0B0D] border border-white/10 p-3 relative group rounded">
                <img
                  src="/assets/HASHARC STUDIO.png"
                  alt="HASHARC STUDIO"
                  className="w-full h-auto border border-white/5 grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#FF2A2A] -translate-x-1 -translate-y-1" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#22D3EE] translate-x-1 translate-y-1" />
              </div>
            </div>
          </SpotlightCard>
        </FadeInSection>
      </div>
    </PageTransition>
  );
}
