import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { CERTIFICATION, EDUCATION } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const certRef = useRef(null);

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
              end: 'bottom 80%',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.fromTo(
        '.edu-card',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.cert-card',
        { opacity: 0, y: 30, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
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

  const handleCertMove = (e) => {
    if (shouldReduceMotion || !certRef.current) return;
    const rect = certRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    certRef.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };

  const handleCertLeave = () => {
    if (!certRef.current) return;
    certRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section id="education" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Education &amp; Certification
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Foundation
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-8">
            <div className="relative ml-3 pl-7 sm:ml-5 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-[2px] bg-purple-500/15"
              />
              <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-gradient-to-b from-sky-400 via-purple-500 to-violet-400 shadow-[0_0_14px_rgba(139,92,246,0.6)]"
              />

              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.id}
                  className={`edu-card relative ${idx !== EDUCATION.length - 1 ? 'mb-7' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[45px] ${
                      edu.current
                        ? 'border-sky-400 bg-[#08090F] shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                        : 'border-purple-400 bg-[#08090F]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        edu.current ? 'bg-sky-400 animate-ping' : 'bg-purple-400'
                      }`}
                    />
                  </span>

                  <div className="glass-card shine-sweep rounded-3xl p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                            {edu.degree}
                          </h3>
                          <p className="mt-1 text-sm text-slate-300">
                            {edu.institution}
                          </p>
                          {edu.university && (
                            <p className="mt-0.5 text-xs text-slate-400">
                              {edu.university}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#08090F]/75 px-3 py-1 text-xs font-medium text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-sky-400" />
                        <span>{edu.period}</span>
                      </span>
                    </div>

                    <div className="mt-4 inline-flex items-center rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.12)]">
                      {edu.score}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Hover Certification Card */}
          <div className="lg:col-span-4">
            <div
              ref={certRef}
              onMouseMove={handleCertMove}
              onMouseLeave={handleCertLeave}
              className="cert-card glass-card shine-sweep sticky top-28 rounded-3xl p-7 transition-transform duration-200 ease-out will-change-transform"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/40 bg-gradient-to-br from-purple-600/30 to-sky-500/30 text-sky-300 shadow-[0_0_24px_rgba(139,92,246,0.25)]">
                <Award className="h-6 w-6" />
              </div>

              <p className="font-mono text-xs font-semibold tracking-wider text-purple-400 uppercase">
                Certification
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {CERTIFICATION.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-200">
                {CERTIFICATION.issuer}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08090F]/75 px-3.5 py-1.5 text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                <span>{CERTIFICATION.period}</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Core Stack Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATION.highlights.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
