import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PERSONAL_INFO } from '../data/portfolioData';

const SESSION_KEY = 'vc_portfolio_intro_seen';

export default function IntroOverlay({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const ringRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(SESSION_KEY, '1');
          setVisible(false);
          onComplete?.();
        },
      });

      tl.fromTo(
        logoRef.current,
        { scale: 0.45, opacity: 0, rotateY: -35 },
        { scale: 1, opacity: 1, rotateY: 0, duration: 0.55, ease: 'back.out(1.7)' }
      )
        .fromTo(
          ringRef.current,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          nameRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, y: 12 },
          {
            clipPath: 'inset(0 0% 0 0)',
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.15'
        )
        .fromTo(
          roleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          '-=0.25'
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            scale: 1.03,
            duration: 0.45,
            delay: 0.25,
            ease: 'power2.inOut',
          }
        );
    }, containerRef);

    return () => ctx.revert();
  }, [visible, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem(SESSION_KEY, '1');
    setVisible(false);
    onComplete?.();
  };

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Portfolio introduction"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#06070d]"
    >
      {/* Ambient blue/violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-purple-600/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 translate-x-20 translate-y-12 rounded-full bg-sky-500/20 blur-[110px]"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Luminous circular energy ring + 3D VC Logo */}
        <div className="relative flex h-28 w-28 items-center justify-center perspective-1000">
          <div
            ref={ringRef}
            className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8B5CF6,#38BDF8,#A78BFA,#8B5CF6)] p-[2px] shadow-[0_0_36px_rgba(139,92,246,0.55)]"
          >
            <div className="h-full w-full rounded-full bg-[#06070d]" />
          </div>
          <div
            ref={logoRef}
            className="relative flex h-20 w-20 items-center justify-center rounded-full border border-purple-400/30 bg-gradient-to-br from-purple-600/20 via-[#101323] to-sky-500/20 font-display text-2xl font-bold tracking-widest text-white shadow-[0_0_24px_rgba(56,189,248,0.35)]"
          >
            {PERSONAL_INFO.initials}
          </div>
        </div>

        {/* Masked Developer Name */}
        <h2
          ref={nameRef}
          className="mt-7 font-display text-2xl font-bold tracking-[0.18em] text-white uppercase sm:text-3xl"
        >
          {PERSONAL_INFO.name}
        </h2>

        {/* Gradient Title */}
        <p
          ref={roleRef}
          className="mt-2 bg-gradient-to-r from-purple-400 via-violet-300 to-sky-400 bg-clip-text font-mono text-xs font-semibold tracking-[0.25em] text-transparent uppercase sm:text-sm"
        >
          {PERSONAL_INFO.title}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="mt-12 cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:border-purple-400/50 hover:text-white"
      >
        Skip Intro
      </button>
    </div>
  );
}
