import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/content';
import { PortfolioProject } from '../types';
import { ArrowRight, X, BarChart3 } from 'lucide-react';

interface PortfolioShowcaseProps {
  onOpenInquiryWithProject?: (projectTitle: string) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onOpenInquiryWithProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const categories = [
    { id: 'all', label: 'All Deployments' },
    { id: 'erp', label: 'Enterprise ERP' },
    { id: 'virtual-tour', label: '360° Virtual Tours' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'web', label: 'Web Applications' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-slate-100/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
              Verified Case Studies
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
              Engineered Deployments Delivering Measurable Impact
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Explore how TechSakha combines deep software engineering, Google-certified 360° media, and domain expertise to solve real operational bottlenecks.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
                ease: easeCurve,
              }}
              className="group rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg"
            >
              {/* Card Visual Graphic Container */}
              <div className="relative h-48 w-full bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/40 p-5 flex flex-col justify-between border-b border-slate-200 dark:border-slate-800/80 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {project.categoryLabel}
                  </span>
                  <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                    {project.year}
                  </span>
                </div>

                {/* Styled architectural graphic representation */}
                <div className="flex items-center justify-center py-4">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 group-hover:border-blue-400 dark:group-hover:border-blue-500/50 group-hover:scale-105 transition-all flex items-center justify-center shadow-md">
                    <BarChart3 className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
                  </div>
                </div>

                {/* Primary Metric Ribbon */}
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">{project.results[0]?.description}</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                    {project.results[0]?.metric}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">
                    Client: {project.client}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="text-[11px] font-mono bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <span className="text-[11px] text-slate-400 font-mono">
                    Verified Deployment
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal with Reveal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-sm animate-fade-in">
          <motion.div 
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 shadow-2xl transition-colors"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
              Case Study · {activeProject.categoryLabel} ({activeProject.year})
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display">
              {activeProject.title}
            </h3>

            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Client Partner: <strong className="text-slate-800 dark:text-slate-200">{activeProject.client}</strong>
            </div>

            {/* Results Grid - Quantified Precision */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeProject.results.map((res, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">
                    {res.metric}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {res.description}
                  </div>
                </div>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold uppercase text-xs tracking-wider mb-2 text-slate-800 dark:text-slate-300">
                  The Engineering Challenge:
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeProject.challenge}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold uppercase text-xs tracking-wider mb-2 text-slate-800 dark:text-slate-300">
                  TechSakha Architectural Solution:
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeProject.solution}
                </p>
              </div>
            </div>

            {/* Client Testimonial */}
            {activeProject.clientQuote && (
              <div className="mt-6 p-5 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50">
                <p className="text-xs sm:text-sm italic text-blue-900 dark:text-blue-200 leading-relaxed">
                  "{activeProject.clientQuote.text}"
                </p>
                <div className="mt-3 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {activeProject.clientQuote.author}
                  </span>
                  <span>{activeProject.clientQuote.role}</span>
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-6">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Technologies Implemented
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProject.technologies.map(t => (
                  <span key={t} className="px-2.5 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  const title = activeProject.title;
                  setActiveProject(null);
                  if (onOpenInquiryWithProject) {
                    onOpenInquiryWithProject(title);
                  }
                }}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Inquire for Similar Solution</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
