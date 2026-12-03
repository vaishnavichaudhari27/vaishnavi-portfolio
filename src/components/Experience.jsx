import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Professional Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Work &amp;{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Industry Journey
            </span>
          </h2>
        </motion.div>

        <div className="relative ml-3 border-l border-purple-500/25 pl-7 sm:ml-6 sm:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className={`relative ${idx !== EXPERIENCES.length - 1 ? 'mb-10' : ''}`}
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[49px] ${
                  exp.current
                    ? 'border-sky-400 bg-[#08090F] shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                    : 'border-purple-400 bg-[#08090F] shadow-[0_0_12px_rgba(139,92,246,0.5)]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.current ? 'bg-sky-400' : 'bg-purple-400'
                  }`}
                />
              </span>

              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-purple-300 sm:text-base">
                      <Briefcase className="h-4 w-4 shrink-0 text-purple-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08090F]/70 px-3.5 py-1.5 text-xs font-medium text-slate-300">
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
