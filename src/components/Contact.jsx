import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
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

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      message:
        'Your email client has been opened with your pre-filled message to Vaishnavi. You can also reach out directly via email or LinkedIn.',
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="contact-reveal mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Build Something{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Great Together
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-300">
            I&apos;m open to connecting and discussing web development
            opportunities and projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <div className="contact-reveal flex flex-col gap-4 lg:col-span-5">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="glass-card shine-sweep flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-purple-400/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Phone</p>
                <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.emailHref}
              className="glass-card shine-sweep flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-sky-400/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">Email</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Location</p>
                <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="glass-card flex items-center justify-between rounded-2xl p-5">
              <span className="text-sm font-medium text-slate-300">
                Social Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08090F]/70 text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-white"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#08090F]/70 text-slate-200 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:text-white"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form with Animated Border Glow */}
          <div className="contact-reveal relative rounded-3xl p-[1px] bg-gradient-to-br from-purple-500/35 via-white/10 to-sky-500/35 lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-card h-full rounded-[23px] border-0 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#08090F]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:shadow-[0_0_16px_rgba(139,92,246,0.25)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#08090F]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:shadow-[0_0_16px_rgba(56,189,248,0.25)] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project discussion or opportunity"
                  className="w-full rounded-xl border border-white/10 bg-[#08090F]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:shadow-[0_0_16px_rgba(139,92,246,0.25)] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or role..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#08090F]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:shadow-[0_0_16px_rgba(56,189,248,0.25)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <AnimatePresence>
                {status && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <MagneticButton
                as="button"
                type="submit"
                strength={0.14}
                className="shine-sweep mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.4)] transition hover:shadow-[0_0_32px_rgba(56,189,248,0.55)]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
