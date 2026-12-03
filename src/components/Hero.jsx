import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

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

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-[#101323]/80 px-4 py-1.5 text-xs font-medium text-purple-200 shadow-[0_0_20px_rgba(139,92,246,0.18)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Hello, I&apos;m</span>
          </motion.div>

          <h1 className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.08]">
            <span className="animate-gradient-text bg-gradient-to-r from-white via-purple-300 to-sky-400 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Animated Role */}
          <div className="mt-4 flex h-10 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={PERSONAL_INFO.roles[roleIndex]}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="font-display text-xl font-semibold text-sky-300 sm:text-2xl"
              >
                {PERSONAL_INFO.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.tagline}
          </p>

          {/* Location */}
          <div className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-purple-400" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.a
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.45)] transition hover:shadow-[0_0_32px_rgba(56,189,248,0.55)]"
            >
              <span>View My Projects</span>
              <ArrowDown className="h-4 w-4" />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleResumeDownload}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-purple-500/40 bg-[#101323]/80 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-sky-400/60 hover:bg-[#161a30]"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </motion.button>

            <motion.a
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-purple-400/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>Contact Me</span>
            </motion.a>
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
          <div className="mt-8 flex items-center gap-4">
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
        </motion.div>

        {/* Right Profile Portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft purple/blue glow */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-purple-600/35 via-violet-500/20 to-sky-500/35 blur-2xl" />

            {/* Animated gradient ring */}
            <div className="relative h-64 w-64 rounded-full p-[3px] sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#38bdf8,#a78bfa,#8b5cf6)] opacity-85"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#08090F] bg-gradient-to-b from-[#1a1f3c] via-[#101323] to-[#08090F]">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
