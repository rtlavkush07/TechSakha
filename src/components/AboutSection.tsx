import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Target, Code } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Narrative with Scroll Reveal */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, ease: easeCurve }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
              Our Roots &amp; Mission
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              Founded in 2017 to Deliver Enterprise-Grade Engineering at Startup Velocity
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              TechSakha was established by three passionate IT engineers who noticed a critical void in the market: ambitious businesses were forced to choose between exorbitant global consulting conglomerates or unreliable gig freelancers who vanished after writing messy code.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Today, operating from Meerut and Delhi NCR with a globally distributed client base across North America, Europe, and India, TechSakha has delivered over 840+ software and digital initiatives. We also conceived and scale <strong className="text-slate-900 dark:text-white">Vedmarg</strong>, our proprietary EdTech ERP powering more than 180 educational institutions.
            </p>

            {/* Core Values / Operational Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-2 font-semibold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-1">
                  <Code className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Strict Code Standards</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Clean Architecture, continuous integration, 100% test coverage on business logic, and total source ownership.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-2 font-semibold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-1">
                  <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Transparent Fixed Scope</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No hidden billing traps or unexpected scope creep. Clear milestone billing and daily Git progress visibility.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Visual / Metric Card with Scroll Reveal */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96, y: 20 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeCurve }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-8 relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display mb-6">
                Company Fast Facts
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Legal Entity</span>
                  <span className="text-slate-900 dark:text-white font-mono font-medium">Menace TechSakha Services Pvt. Ltd.</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Established</span>
                  <span className="text-slate-900 dark:text-white font-mono font-medium">2017 (8+ Years Active)</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Headquarters</span>
                  <span className="text-slate-900 dark:text-white font-medium">Meerut &amp; Delhi NCR, India</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Google Certification</span>
                  <span className="text-blue-600 dark:text-blue-400 font-medium">Google Street View Trusted Partner</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">National Accreditation</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">StartupIndia (DPIIT Verified)</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Flagship SaaS Product</span>
                  <span className="text-amber-600 dark:text-amber-400 font-medium">Vedmarg EdTech ERP</span>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-500/40 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg font-mono shrink-0">
                  8+
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Years of Continuous Delivery</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Trusted by 700+ founders, institutions, and enterprise directors worldwide.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
