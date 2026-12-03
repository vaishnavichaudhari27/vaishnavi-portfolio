import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = [
  { top: '12%', left: '8%', size: 3, delay: 0, duration: 7 },
  { top: '24%', left: '84%', size: 4, delay: 1.2, duration: 9 },
  { top: '38%', left: '16%', size: 2, delay: 0.6, duration: 8 },
  { top: '52%', left: '91%', size: 3, delay: 2.1, duration: 7.5 },
  { top: '68%', left: '12%', size: 4, delay: 1.5, duration: 10 },
  { top: '78%', left: '76%', size: 3, delay: 0.4, duration: 8.5 },
  { top: '18%', left: '52%', size: 2, delay: 1.8, duration: 9.5 },
  { top: '86%', left: '34%', size: 3, delay: 0.9, duration: 7.2 },
];

export default function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();
  const spotlightRef = useRef(null);
  const meshRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const onPointerMove = (e) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(139, 92, 246, 0.09), rgba(56, 189, 248, 0.04) 40%, transparent 70%)`;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ctx = gsap.context(() => {
      if (meshRef.current) {
        gsap.to(meshRef.current, {
          y: -90,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });
      }
    });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090F]"
    >
      {/* Very light technology grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167, 139, 250, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Mouse-reactive spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-300"
      />

      {/* Scroll-linked ambient gradient mesh */}
      <div ref={meshRef} className="absolute inset-0 will-change-transform">
        <motion.div
          className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-purple-600/20 blur-[135px]"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, 36, -20, 0], y: [0, 28, 12, 0], scale: [1, 1.08, 0.96, 1] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-sky-500/15 blur-[135px]"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, -40, 20, 0], y: [0, -30, 24, 0], scale: [1, 0.94, 1.07, 1] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-44 left-1/3 h-[26rem] w-[26rem] rounded-full bg-violet-600/15 blur-[140px]"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, 30, -30, 0], y: [0, -24, 18, 0] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Subtle luminous horizontal beam */}
      <div className="absolute top-1/4 left-0 h-px w-full bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute top-3/4 left-0 h-px w-full bg-gradient-to-r from-transparent via-sky-500/15 to-transparent" />

      {/* Subtle floating particles */}
      {PARTICLES.map((p, index) => (
        <motion.span
          key={index}
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          className="absolute rounded-full bg-gradient-to-r from-purple-400 to-sky-400 opacity-40 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -18, 0], opacity: [0.2, 0.65, 0.2] }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
