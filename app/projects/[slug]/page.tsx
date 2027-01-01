import { PRIMARY_PROJECTS, SECONDARY_PROJECTS } from '../../../data/portfolio';
import { SpotlightCard } from '../../../components/SpotlightCard';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  const allProjects = [...PRIMARY_PROJECTS, ...SECONDARY_PROJECTS];
  return allProjects.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const allProjects = [...PRIMARY_PROJECTS, ...SECONDARY_PROJECTS];
  const project = allProjects.find((p) => p.id === slug);

  if (!project) {
    return (
      <div className="min-h-[70vh] pt-32 flex flex-col items-center justify-center text-[#FF2A2A] font-mono gap-4">
        <div>&gt; SYSTEM ERROR: PROJECT NOT FOUND</div>
        <Link href="/work" className="text-xs text-white/70 hover:text-[#FF2A2A] underline">
          RETURN TO WORK ARCHIVE
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
      {/* Sub-page Breadcrumb */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <Link
          href="/work"
          className="inline-flex items-center space-x-2 font-mono text-xs tracking-[0.18em] text-white/70 hover:text-[#FF2A2A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO WORK</span>
        </Link>
        <div className="font-mono text-[10px] text-white/50 tracking-[0.2em]">
          +{project.number} // {project.id.toUpperCase()}
        </div>
      </div>

      {/* Hero Content */}
      <div className="font-mono text-xs text-[#FF2A2A] uppercase tracking-[0.22em] mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-[#FF2A2A]" />
        <span>{project.category}</span>
      </div>
      <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.88] tracking-tight mb-4 text-white">
        {project.title}
      </h1>
      {project.subtitle && (
        <p className="font-mono text-sm sm:text-base text-[#7A7D85] uppercase tracking-[0.18em] mb-10">
          {project.subtitle}
        </p>
      )}

      {/* Hero Image */}
      {project.imageSrc && (
        <SpotlightCard className="w-full h-[280px] sm:h-[480px] lg:h-[640px] mb-14 rounded border border-white/10 relative overflow-hidden group">
          <img
            src={project.imageSrc}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-5 left-5 font-mono text-[10px] text-[#22D3EE] tracking-[0.2em]">
            ASSET: {project.id}_preview
          </div>
        </SpotlightCard>
      )}

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase mb-4 border-b border-white/10 pb-2">
              SYSTEM DESCRIPTION
            </h2>
            <p className="font-sans text-lg sm:text-xl text-[#9A9DA6] leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase mb-4 border-b border-white/10 pb-2">
              TECHNICAL STACK
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-[#141418] border border-white/10 text-white/80 text-xs font-mono uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs text-white/50 tracking-[0.2em] uppercase mb-4 border-b border-white/10 pb-2">
              METRICS
            </h2>
            <div className="space-y-2 font-mono text-xs text-[#22D3EE]">
              {project.metrics ? (
                project.metrics.map((m) => <div key={m}>&gt; {m}</div>)
              ) : (
                <div>&gt; PRODUCTION DEPLOYMENT ACTIVE</div>
              )}
            </div>
          </div>

          <div className="pt-2">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#FF2A2A] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center space-x-2"
            >
              <span>LAUNCH DEPLOYMENT</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
