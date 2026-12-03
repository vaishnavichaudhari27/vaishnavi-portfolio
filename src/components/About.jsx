import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Globe, Server, Database } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { label: 'React.js', icon: Code2, color: 'text-sky-400' },
  { label: 'Node.js & Express.js', icon: Server, color: 'text-purple-400' },
  { label: 'MongoDB', icon: Database, color: 'text-emerald-400' },
  { label: 'Hosting & Deployment', icon: Globe, color: 'text-violet-400' },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const codeCardRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-underline',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-left',
        { opacity: 0, x: -36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-right',
        { opacity: 0, x: 36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.75,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleCodeMove = (e) => {
    if (shouldReduceMotion || !codeCardRef.current) return;
    const rect = codeCardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    codeCardRef.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };

  const handleCodeLeave = () => {
    if (!codeCardRef.current) return;
    codeCardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section id="about" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            About Me
          </p>
          <h2 className="mt-2 inline-block font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Crafting Reliable{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Full Stack Solutions
            </span>
            <span className="about-underline mt-2 block h-0.5 w-full origin-left bg-gradient-to-r from-purple-500 via-sky-400 to-transparent" />
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Professional Summary */}
          <div className="about-left glass-card shine-sweep rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
              {PERSONAL_INFO.aboutSummary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#08090F]/60 px-4 py-3 transition hover:-translate-y-0.5 hover:border-purple-500/40"
                  >
                    <Icon className={`h-5 w-5 shrink-0 ${item.color}`} />
                    <span className="text-sm font-medium text-slate-200">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Tilt Developer Code Card */}
          <div
            ref={codeCardRef}
            onMouseMove={handleCodeMove}
            onMouseLeave={handleCodeLeave}
            className="about-right glass-card overflow-hidden rounded-3xl transition-transform duration-200 ease-out will-change-transform lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0c0e1a] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                developer.profile.js
              </span>
            </div>

            <pre className="overflow-x-auto p-6 font-mono text-xs leading-6 text-slate-300 sm:text-sm sm:leading-7">
              <code>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-sky-300">developer</span>{' '}
                <span className="text-slate-400">=</span> {'{\n'}
                {'  '}
                <span className="text-violet-300">name</span>:{' '}
                <span className="text-emerald-300">&apos;Vaishnavi Chaudhari&apos;</span>,{'\n'}
                {'  '}
                <span className="text-violet-300">role</span>:{' '}
                <span className="text-emerald-300">&apos;Full Stack Developer&apos;</span>,{'\n'}
                {'  '}
                <span className="text-violet-300">location</span>:{' '}
                <span className="text-emerald-300">&apos;Pune, Maharashtra&apos;</span>,{'\n'}
                {'  '}
                <span className="text-violet-300">education</span>:{' '}
                <span className="text-emerald-300">&apos;MCA (Pursuing)&apos;</span>,{'\n'}
                {'  '}
                <span className="text-violet-300">stack</span>: [{'\n'}
                {'    '}
                <span className="text-sky-300">&apos;React.js&apos;</span>,{' '}
                <span className="text-sky-300">&apos;Node.js&apos;</span>,{'\n'}
                {'    '}
                <span className="text-sky-300">&apos;Express.js&apos;</span>,{' '}
                <span className="text-sky-300">&apos;MongoDB&apos;</span>
                {'\n  '}],{'\n'}
                {'  '}
                <span className="text-violet-300">hosting</span>: [
                <span className="text-amber-300">&apos;Hostinger&apos;</span>,{' '}
                <span className="text-amber-300">&apos;GoDaddy&apos;</span>]{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
