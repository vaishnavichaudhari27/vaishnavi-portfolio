import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
              end: 'bottom 78%',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section id="experience" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Professional Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Work &amp;{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Industry Journey
            </span>
          </h2>
        </div>

        <div className="relative ml-3 pl-7 sm:ml-6 sm:pl-10">
          {/* Base dim track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[2px] bg-purple-500/15"
          />
          {/* Scroll-drawn neon progress line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-gradient-to-b from-sky-400 via-purple-500 to-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.7)]"
          />

          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className={`exp-card relative ${idx !== EXPERIENCES.length - 1 ? 'mb-10' : ''}`}
            >
              {/* Pulsing Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[49px] ${
                  exp.current
                    ? 'border-sky-400 bg-[#08090F] shadow-[0_0_18px_rgba(56,189,248,0.85)]'
                    : 'border-purple-400 bg-[#08090F] shadow-[0_0_14px_rgba(139,92,246,0.65)]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.current ? 'bg-sky-400 animate-ping' : 'bg-purple-400'
                  }`}
                />
              </span>

              <div className="glass-card shine-sweep rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-purple-300 sm:text-base">
                      <Briefcase className="h-4 w-4 shrink-0 text-purple-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08090F]/75 px-3.5 py-1.5 text-xs font-medium text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
