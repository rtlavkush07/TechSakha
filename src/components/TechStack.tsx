import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TECH_STACK } from '../data/content';
import { Terminal, Cpu, Server, Database, Smartphone, Cloud, TrendingUp } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'database' | 'mobile' | 'cloud' | 'marketing'>('all');
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend APIs' },
    { id: 'database', label: 'Databases & Cache' },
    { id: 'mobile', label: 'Mobile SDKs' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'marketing', label: 'Growth & Ads' },
  ] as const;

  const filtered = activeCategory === 'all' 
    ? TECH_STACK 
    : TECH_STACK.filter(t => t.category === activeCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'frontend': return <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'backend': return <Server className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'database': return <Database className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'mobile': return <Smartphone className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'cloud': return <Cloud className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'marketing': return <TrendingUp className="w-4 h-4 text-pink-600 dark:text-pink-400" />;
      default: return <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section id="tech-stack" className="py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Scroll Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
              Engineering Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              Industrial-Strength Tech Stack
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              We do not build on deprecated frameworks. TechSakha utilizes modern, battle-tested tools that guarantee high velocity, zero technical debt, and effortless vertical scaling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer ${
                  activeCategory === c.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tech Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item, index) => (
            <motion.div
              key={item.name}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-25px' }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : (index % 4) * 0.06,
                ease: easeCurve,
              }}
              className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                <span>Production Standard</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Strict SLA</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quality Guarantees Banner with Scroll Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-slate-50 dark:from-slate-900 dark:to-blue-950/30 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 transition-colors shadow-sm"
        >
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Engineering Commitments to Every Client
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
              100% Code Ownership transfer upon final invoice · Daily automated Git commits · Dedicated staging preview URL with every pull request.
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs font-mono text-slate-700 dark:text-slate-300 shrink-0">
            <div>
              <span className="text-slate-900 dark:text-white font-bold block text-sm">99.9%</span>
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">Uptime SLA</span>
            </div>
            <div className="w-px h-8 bg-slate-300 dark:bg-slate-800" />
            <div>
              <span className="text-slate-900 dark:text-white font-bold block text-sm">&lt;1.2s</span>
              <span className="text-slate-500 dark:text-slate-400 text-[11px]">Core Web Vitals</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
