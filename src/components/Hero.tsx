import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Award } from 'lucide-react';
import { COMPANY_STATS } from '../data/content';
import img from "../images/img.png";

interface HeroProps {
  onExploreModules: () => void;
  onOpenEstimator: () => void;
  onOpenQuoteModal: () => void;
  onOpenClientPortal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreModules,
  onOpenEstimator,
  onOpenQuoteModal,
  onOpenClientPortal
}) => {
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Background radial glow & geometric grid */}
      <div className="absolute inset-0 subtle-grid opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] radial-glow pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Value Proposition */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Clean unboxed editorial kicker */}
            {/* <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 inline-block animate-pulse" />
              <span>Award-Winning Software &amp; Digital Solutions Agency</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">Est. 2017</span>
            </div> */}

            {/* Display Headline with balanced wrapping */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display leading-[1.1] max-w-2xl text-balance">
              We build

            </h1>
             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display leading-[1.1] max-w-2xl text-balance">
              Business Websites,

            </h1>
             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display leading-[1.1] max-w-2xl text-balance">
              AI Solutions
That Grow Your Business

            </h1>

         {/* Clear value prose */}
<p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
  We build <strong className="text-slate-900 dark:text-white font-semibold">smart digital solutions</strong> that help businesses simplify operations, reach more customers, and grow faster. From high-performance websites and AI-powered solutions to custom software, mobile apps, and business automation, we turn ideas into <strong className="text-slate-900 dark:text-white font-semibold">technology that delivers real results</strong>.
</p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <button
                onClick={onExploreModules}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-lg shadow-blue-600/25 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
              >
                <span>Explore Service Modules</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenEstimator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-slate-500 cursor-pointer"
              >
                <span>Interactive Cost Estimator</span>
              </button>
            </div>

            {/* Existing Client Portal Direct Jump */}
            {onOpenClientPortal && (
              <div className="pt-1 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <span>Active enterprise engagement?</span>
                <button
                  type="button"
                  onClick={onOpenClientPortal}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Track Sprints in Client Portal</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}

            {/* Trust Markers - clean unboxed row */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>840+ Completed Projects</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Google Street View Trusted</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>4x GECL Award Winner</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Architectural Interactive Showcase Container */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96, y: 20 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: easeCurve }}
            className="lg:col-span-5"
          >
            {/* <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 p-5 shadow-xl dark:shadow-2xl backdrop-blur-sm transition-colors"> */}
            <div className="relative    p-5   transition-colors">
              {/* Window Header */}
              {/* <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2"> 
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  </div>
                  <span className="font-mono text-slate-600 dark:text-slate-400 ml-2 text-[11px]">techsakha.architecture.hub</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  <span>Production Ready</span>
                </div>
              </div> */}

              {/* Module Stack Visualization */}
              {/* <div className="space-y-3"> */}
              <img src={img} alt=""  className="rounded"/>
                {/* Module 1: Web & Client */}
                {/* <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 font-mono text-xs font-bold">
                        01
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          Frontend &amp; Responsive Web Apps
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          React 19 · Next.js · TypeScript · Tailwind CSS
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">98 Lighthouse</span>
                  </div>
                </div> */}

                {/* Module 2: Enterprise Software & ERP */}
                {/* <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                        02
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          Vedmarg EdTech &amp; Custom ERP Core
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Automated Billing · WhatsApp API · Multi-Tenant
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">180+ Installs</span>
                  </div>
                </div>

                {/* Module 3: Mobile Engineering */}
                {/* <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-500/50 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950/80 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center text-purple-600 dark:text-purple-400 font-mono text-xs font-bold">
                        03
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          Cross-Platform Mobile Suites
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Flutter · React Native · Native Swift/Kotlin
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">60 fps Native</span>
                  </div>
                </div> */}

                {/* Module 4: Google 360 Tour */}
                {/* <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/50 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-amber-600 dark:text-amber-400 font-mono text-xs font-bold">
                        04
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          Google Street View 360° Tours
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Certified HDR 8K Spatial Panoramic Mapping
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 tabular-nums">Certified</span>
                  </div>
                </div> */}
              {/* </div> */}

              {/* Bottom Card Action */}
              {/* <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Have a custom specification?</span>
                <button
                  onClick={onOpenQuoteModal}
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Book Tech Review</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div> */}
            </div>
          </motion.div>
        </div>

        {/* Quantified Proof Bar */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2, ease: easeCurve }}
          className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
