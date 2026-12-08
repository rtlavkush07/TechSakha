import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Star, BadgeCheck } from 'lucide-react';
import { AWARDS_LIST, TESTIMONIALS } from '../data/content';

export const TrustAndAwards: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="py-20 lg:py-28 bg-slate-100/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Awards Header with Scroll Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="max-w-3xl mb-12"
        >
          <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
            Industry Recognition &amp; Standards
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
            Recognized for Excellence in Software &amp; Spatial Innovation
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            TechSakha is vetted and accredited by leading technology consortiums, government bodies, and international standards institutions.
          </p>
        </motion.div>

        {/* Awards Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AWARDS_LIST.map((award, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: easeCurve,
              }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/50 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                  {index === 0 ? <Award className="w-5 h-5 text-amber-500 dark:text-amber-400" /> :
                   index === 1 ? <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" /> :
                   index === 2 ? <BadgeCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" /> :
                   <CheckCircle2 className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />}
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
                  {award.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {award.subtitle}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-900 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {award.institution}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Attributable Client Testimonials Section with Reveal */}
        <div className="mt-20">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: easeCurve }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
          >
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-1">
                Client Testimonials
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display">
                What Leaders Say About TechSakha
              </h3>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="flex text-amber-500 dark:text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </span>
              <span className="font-semibold text-slate-900 dark:text-white ml-1">4.9 / 5.0</span>
              <span>across 140+ verified reviews</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.id}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                  ease: easeCurve,
                }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850 mb-3">
                    <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400">
                      {t.projectType}
                    </span>
                    <div className="flex text-amber-500 dark:text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                    "{t.quote}"
                  </p>

                  <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-850 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 block text-[11px] mb-0.5">Measurable Outcome:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {t.outcome}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.author}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.role}, {t.company}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {t.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
