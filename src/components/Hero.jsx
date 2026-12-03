import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import HeroWebGLCanvas from './HeroWebGLCanvas';
import MagneticButton from './MagneticButton';

const FLOATING_TECH = [
  { label: 'React.js', pos: '-top-3 -left-4 sm:-left-8', delay: 0 },
  { label: 'Node.js', pos: 'top-8 -right-4 sm:-right-10', delay: 0.8 },
  { label: 'MongoDB', pos: 'bottom-10 -left-5 sm:-left-10', delay: 1.4 },
  { label: 'JavaScript', pos: '-bottom-2 right-0 sm:-right-6', delay: 2.0 },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(null);

  const heroRef = useRef(null);
  const portraitCardRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  // GSAP Split-Character & Coordinated Entrance
  useEffect(() => {
    if (shouldReduceMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-char',
        { opacity: 0, y: 28, rotateX: -35, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 0.65,
          stagger: 0.025,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.35,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handlePortraitMove = (e) => {
    if (shouldReduceMotion || !portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    portraitCardRef.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(8px)`;
  };

  const handlePortraitLeave = () => {
    if (!portraitCardRef.current) return;
    portraitCardRef.current.style.transform =
      'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
  };

  const handleResumeDownload = async () => {
    setResumeNotice(null);
    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePath;
        link.download = 'Vaishnavi-Chaudhari-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setResumeNotice({
          type: 'success',
          message: 'Downloading Vaishnavi-Chaudhari-Resume.pdf...',
        });
      } else {
        setResumeNotice({
          type: 'info',
          message:
            'Resume PDF not added yet. Place your PDF at public/Vaishnavi-Chaudhari-Resume.pdf to enable download.',
        });
      }
    } catch {
      setResumeNotice({
        type: 'info',
        message:
          'Resume PDF not added yet. Place your PDF at public/Vaishnavi-Chaudhari-Resume.pdf to enable download.',
      });
    }
  };

  const nameWords = PERSONAL_INFO.name.toUpperCase().split(' ');

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Lightweight 3D Three.js Background */}
      <HeroWebGLCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-[#101323]/80 px-4 py-1.5 text-xs font-medium text-purple-200 shadow-[0_0_20px_rgba(139,92,246,0.18)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Hello, I&apos;m</span>
          </div>

          {/* Split-text 3D Character Reveal Heading */}
          <h1
            aria-label={PERSONAL_INFO.name}
            className="perspective-1000 font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.08]"
          >
            {nameWords.map((word, wIdx) => (
              <span key={word} className="mr-3 inline-block whitespace-nowrap last:mr-0">
                {word.split('').map((char, cIdx) => (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    className="hero-char animate-gradient-text inline-block bg-gradient-to-r from-white via-purple-300 to-sky-400 bg-clip-text text-transparent"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          {/* Animated Role */}
          <div className="hero-stagger mt-4 flex h-10 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={PERSONAL_INFO.roles[roleIndex]}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
                className="font-display text-xl font-semibold text-sky-300 sm:text-2xl"
              >
                {PERSONAL_INFO.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="hero-stagger mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.tagline}
          </p>

          {/* Location */}
          <div className="hero-stagger mt-5 inline-flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-purple-400" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          {/* Magnetic CTAs */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              as="a"
              href="#projects"
              className="shine-sweep inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.45)] transition hover:shadow-[0_0_34px_rgba(56,189,248,0.6)]"
            >
              <span>View My Projects</span>
              <ArrowDown className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-purple-500/40 bg-[#101323]/80 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-sky-400/60 hover:bg-[#161a30]"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-purple-400/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          {/* Resume feedback notice */}
          <AnimatePresence>
            {resumeNotice && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className={`mt-4 flex max-w-xl items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                  resumeNotice.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                    : 'border-sky-500/30 bg-sky-500/10 text-sky-200'
                }`}
              >
                {resumeNotice.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                )}
                <span>{resumeNotice.message}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Social Links */}
          <div className="hero-stagger mt-8 flex items-center gap-4">
            <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
              Connect
            </span>
            <span className="h-px w-8 bg-white/15" />
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101323]/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101323]/80 text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right 3D Floating Profile Portrait + Tech Badges */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: 'easeOut' }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div
            ref={portraitCardRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative flex items-center justify-center transition-transform duration-200 ease-out will-change-transform"
          >
            {/* Ambient purple/blue glow */}
            <div className="animate-pulse-ring absolute -inset-6 rounded-full bg-gradient-to-tr from-purple-600/35 via-violet-500/20 to-sky-500/35 blur-2xl" />

            {/* Outer dashed orbital ring */}
            <div
              aria-hidden="true"
              className="animate-spin-reverse-slow absolute -inset-5 rounded-full border border-dashed border-sky-400/25"
            />

            {/* Rotating neon gradient border */}
            <div className="relative h-64 w-64 rounded-full p-[3px] sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#38bdf8,#a78bfa,#8b5cf6)] opacity-90"
              />
              <div className="shine-sweep relative h-full w-full overflow-hidden rounded-full border-4 border-[#08090F] bg-gradient-to-b from-[#1a1f3c] via-[#101323] to-[#08090F]">
                {!imgError ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Vaishnavi Chaudhari - Full Stack Developer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161a35] to-[#0b0d18] p-6 text-center">
                    <span className="font-display text-5xl font-bold tracking-wider text-transparent bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text">
                      {PERSONAL_INFO.initials}
                    </span>
                    <span className="text-xs text-slate-400">
                      Add photo at public/images/profile.jpg
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Floating Glassmorphism Tech Badges */}
            {FLOATING_TECH.map((badge) => (
              <motion.div
                key={badge.label}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 3.8,
                  delay: badge.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`absolute ${badge.pos} z-20 rounded-xl border border-purple-400/30 bg-[#101323]/85 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200 shadow-[0_8px_24px_rgba(0,0,0,0.6),0_0_14px_rgba(139,92,246,0.25)] backdrop-blur-md`}
              >
                {badge.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
