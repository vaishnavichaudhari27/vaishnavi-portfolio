import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
  Check,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  core: Sparkles,
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 36, rotateX: 12 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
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

  const handleCardMove = (e) => {
    if (shouldReduceMotion) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform =
      'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  };

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technologies &amp;{' '}
              <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
                Core Capabilities
              </span>
            </h2>
          </div>

          {/* Decorative orbital stack indicator */}
          <div className="hidden items-center gap-3 rounded-full border border-purple-500/20 bg-[#101323]/70 px-4 py-2 text-xs font-mono text-slate-300 sm:inline-flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
            </span>
            <span>MERN Stack &amp; Modern Web</span>
          </div>
        </div>

        <div className="perspective-1000 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Sparkles;
            return (
              <div
                key={category.id}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="skill-card glass-card shine-sweep group flex flex-col rounded-3xl p-6 transition-transform duration-200 ease-out will-change-transform"
              >
                <div className="mb-5 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} p-[1px] shadow-[0_0_20px_rgba(139,92,246,0.2)]`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0c0e1a] text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Subtle connecting line */}
                <div className="mb-4 h-px w-full bg-gradient-to-r from-purple-500/35 via-sky-400/20 to-transparent" />

                <ul className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#08090F]/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-white hover:shadow-[0_0_14px_rgba(56,189,248,0.25)] sm:text-sm"
                    >
                      <Check className="h-3.5 w-3.5 text-sky-400" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
