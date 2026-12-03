import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Eye, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, onPreview, reducedMotion }) {
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const normX = relX / rect.width - 0.5;
    const normY = relY / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(1000px) rotateY(${normX * 10}deg) rotateX(${-normY * 10}deg) translateY(-6px)`;
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(360px circle at ${relX}px ${relY}px, rgba(139, 92, 246, 0.22), rgba(56, 189, 248, 0.1) 45%, transparent 75%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-card glass-card shine-sweep group relative flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-200 ease-out will-change-transform"
    >
      {/* Cursor-following spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />

      {/* Screenshot Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0b0d18]">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090F]/85 via-transparent to-transparent" />

        <span className="absolute top-3 left-3 z-20 rounded-full border border-purple-400/35 bg-[#08090F]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-purple-200 backdrop-blur-md">
          {project.category}
        </span>

        <button
          type="button"
          onClick={() => onPreview(project)}
          aria-label={`Preview ${project.title} screenshot`}
          className="absolute right-3 bottom-3 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#08090F]/85 px-3 py-1.5 text-xs font-medium text-slate-200 opacity-90 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5 text-sky-400" />
          <span>Preview</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-purple-300 sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-[#08090F]/75 px-2.5 py-1 text-[11px] font-medium text-sky-200 transition group-hover:border-purple-400/30"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/10 px-4 py-2.5 text-xs font-semibold text-purple-200 transition hover:border-purple-400 hover:bg-purple-500/20 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-sweep inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(139,92,246,0.3)] transition hover:shadow-[0_0_26px_rgba(56,189,248,0.5)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [previewProject, setPreviewProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
              Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected{' '}
              <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
                Full Stack &amp; Web Work
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Six real-world web applications and client websites spanning MERN
            stack engineering, multi-city listings, and live healthcare &amp;
            business deployments.
          </p>
        </div>

        <div className="perspective-1000 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPreview={setPreviewProject}
              reducedMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-500/30 bg-[#101323] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {previewProject.title}
                  </h4>
                  <p className="text-xs text-slate-400">{previewProject.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-purple-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[78vh] overflow-auto bg-[#08090F] p-3">
                <img
                  src={previewProject.image}
                  alt={previewProject.title}
                  className="mx-auto w-full rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
