import { motion, useReducedMotion } from 'motion/react';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { CERTIFICATION, EDUCATION } from '../data/portfolioData';

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
            Education &amp; Certification
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic{' '}
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              Foundation
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-8">
            <div className="relative ml-3 border-l border-purple-500/25 pl-7 sm:ml-5 sm:pl-9">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.09 }}
                  className={`relative ${idx !== EDUCATION.length - 1 ? 'mb-7' : ''}`}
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
                        edu.current ? 'bg-sky-400' : 'bg-purple-400'
                      }`}
                    />
                  </span>

                  <div className="glass-card rounded-3xl p-6">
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

                    <div className="mt-4 inline-flex items-center rounded-xl border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200">
                      {edu.score}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certification Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="glass-card sticky top-28 rounded-3xl p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/30 to-sky-500/30 border border-purple-400/40 text-sky-300 shadow-[0_0_24px_rgba(139,92,246,0.25)]">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
