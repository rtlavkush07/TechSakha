import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Globe, 
  Database, 
  Smartphone, 
  TrendingUp, 
  Compass, 
  Palette, 
  ArrowRight, 
  Check, 
  Clock, 
  Layers, 
  X,
  Code2
} from 'lucide-react';
import { SERVICE_MODULES } from '../data/content';
import { ServiceModule } from '../types';

interface ServiceModulesProps {
  onSelectModuleForQuote: (moduleTitle: string) => void;
}

export const ServiceModules: React.FC<ServiceModulesProps> = ({ onSelectModuleForQuote }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'software' | 'web' | 'mobile' | 'marketing' | 'media' | 'design'>('all');
  const [selectedModule, setSelectedModule] = useState<ServiceModule | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const filterTabs = [
    { id: 'all', label: 'All Modules' },
    { id: 'web', label: 'Web Development' },
    { id: 'software', label: 'Software & ERP' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'media', label: '360° Virtual Tours' },
    { id: 'design', label: 'Branding & UI' },
  ] as const;

  const filteredModules = activeFilter === 'all' 
    ? SERVICE_MODULES 
    : SERVICE_MODULES.filter(m => m.category === activeFilter);

  const getModuleIcon = (category: string) => {
    switch (category) {
      case 'web': return <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'software': return <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'mobile': return <Smartphone className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'marketing': return <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'media': return <Compass className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case 'design': return <Palette className="w-5 h-5 text-pink-600 dark:text-pink-400" />;
      default: return <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-100/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
              Modular Engineering Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              Specialized Service Modules Engineered for Execution
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Each module is self-contained with designated tech leads, transparent deliverables, and guaranteed delivery SLAs. Deploy an individual module or assemble a full-stack digital solution with TechSakha.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            {filterTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bento Grid with Asymmetric Hierarchy and Staggered Scroll Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredModules.map((module, index) => {
            const isMarquee = module.id === 'custom-software-erp' || module.id === 'web-engineering';
            
            return (
              <motion.div
                key={module.id}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
                  ease: easeCurve,
                }}
                className={`group rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-lg dark:hover:shadow-blue-950/20 ${
                  isMarquee && activeFilter === 'all' ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Card Header with human editorial numbering */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        {getModuleIcon(module.category)}
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Module {module.number}
                      </span>
                    </div>

                    {module.badge && (
                      <span className="text-[11px] font-medium text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                        {module.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-display">
                    {module.title}
                  </h3>
                  <p className="text-xs text-blue-600 dark:text-blue-300/80 font-medium mt-1">
                    {module.tagline}
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {module.description}
                  </p>

                  {/* Quantified Metric Proof Point */}
                  <div className="mt-5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                        {module.featuredMetric.value}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {module.featuredMetric.label}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{module.estimatedTimeline}</span>
                    </div>
                  </div>

                  {/* Key Feature List */}
                  <div className="mt-5 space-y-2">
                    {module.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack inline unboxed tags */}
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {module.techStack.map((tech) => (
                      <span key={tech} className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedModule(module)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>View Specifications</span>
                  </button>

                  <button
                    onClick={() => onSelectModuleForQuote(module.title)}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Deep-Dive Module Modal */}
      {selectedModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-sm animate-fade-in">
          <motion.div 
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 shadow-2xl transition-colors"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedModule(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close module details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
              <span>Module {selectedModule.number}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedModule.category.toUpperCase()} SPECIFICATION</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display">
              {selectedModule.title}
            </h3>

            <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-300">
              {selectedModule.tagline}
            </p>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedModule.description}
            </p>

            {/* Scope Matrix */}
            <div className="mt-6 grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 dark:text-slate-400 block mb-1">Guaranteed Delivery SLA:</span>
                <span className="text-slate-900 dark:text-white font-semibold flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {selectedModule.estimatedTimeline}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block mb-1">Target Benchmark:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">
                  {selectedModule.featuredMetric.value} ({selectedModule.featuredMetric.label})
                </span>
              </div>
            </div>

            {/* Deliverables Breakdown */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Included Deliverables &amp; Assets
              </h4>
              <div className="space-y-2">
                {selectedModule.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Feature Capabilities */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Engineered Capabilities
              </h4>
              <div className="space-y-2">
                {selectedModule.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-1.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Matrix */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Technology Frameworks
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedModule.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-blue-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Sample Deployment: <strong className="text-slate-800 dark:text-slate-200">{selectedModule.sampleWorkName}</strong>
              </span>

              <button
                onClick={() => {
                  const title = selectedModule.title;
                  setSelectedModule(null);
                  onSelectModuleForQuote(title);
                }}
                className="w-full sm:w-auto px-6 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-md shadow-blue-600/30 cursor-pointer"
              >
                <span>Inquire for {selectedModule.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
