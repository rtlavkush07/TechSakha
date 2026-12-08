import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calculator, ArrowRight, Check, Users, Calendar, Shield, Sparkles } from 'lucide-react';

interface ProjectCalculatorProps {
  onApplyEstimateToQuote: (details: {
    serviceName: string;
    budgetRange: string;
    timeline: string;
    summary: string;
  }) => void;
}

export const ProjectCalculator: React.FC<ProjectCalculatorProps> = ({ onApplyEstimateToQuote }) => {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [selectedService, setSelectedService] = useState<'web' | 'saas' | 'erp' | 'mobile' | 'tour' | 'marketing'>('web');
  const [selectedScale, setSelectedScale] = useState<'mvp' | 'growth' | 'enterprise'>('mvp');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo']);
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const serviceOptions = [
    { id: 'web', name: 'Custom Web Application', baseInr: 45000, baseUsd: 1200, weeks: 3 },
    { id: 'saas', name: 'Full-Stack SaaS Platform', baseInr: 125000, baseUsd: 2800, weeks: 6 },
    { id: 'erp', name: 'Custom ERP / CRM System', baseInr: 180000, baseUsd: 3800, weeks: 8 },
    { id: 'mobile', name: 'Mobile App (iOS & Android)', baseInr: 150000, baseUsd: 3200, weeks: 7 },
    { id: 'tour', name: 'Google 360° Virtual Tour', baseInr: 35000, baseUsd: 850, weeks: 2 },
    { id: 'marketing', name: 'Performance SEO & Ad Growth', baseInr: 40000, baseUsd: 950, weeks: 4 },
  ] as const;

  const scaleMultiplier = {
    mvp: { mult: 1.0, label: 'Startup MVP', team: '1 Lead Architect, 1 Full-Stack Dev, 1 QA' },
    growth: { mult: 1.6, label: 'Growth Scale', team: '1 Tech Lead, 2 Engineers, 1 UI/UX Specialist, 1 QA' },
    enterprise: { mult: 2.5, label: 'Enterprise Grade', team: '1 Solution Architect, 3 Senior Devs, 1 DevOps Engineer, 1 Dedicated PM' },
  };

  const availableAddons = [
    { id: 'seo', name: 'Technical SEO & Rich Schema', inr: 15000, usd: 350 },
    { id: 'maintenance', name: '6-Month Priority 24/7 SLA Support', inr: 35000, usd: 750 },
    { id: 'gateway', name: 'Multi-Currency & International Gateway', inr: 18000, usd: 400 },
    { id: 'whatsapp', name: 'Automated WhatsApp & SMS Gateway', inr: 20000, usd: 450 },
  ];

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter(a => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  // Calculations
  const currentService = serviceOptions.find(s => s.id === selectedService)!;
  const currentScale = scaleMultiplier[selectedScale];
  
  const baseCost = currency === 'INR' ? currentService.baseInr : currentService.baseUsd;
  const scaledCost = baseCost * currentScale.mult;
  
  const addonsCost = selectedAddons.reduce((acc, addonId) => {
    const addon = availableAddons.find(a => a.id === addonId);
    if (!addon) return acc;
    return acc + (currency === 'INR' ? addon.inr : addon.usd);
  }, 0);

  const totalMin = Math.round(scaledCost + addonsCost);
  const totalMax = Math.round(totalMin * 1.25);
  const totalWeeks = Math.max(2, Math.round(currentService.weeks * (selectedScale === 'enterprise' ? 1.5 : selectedScale === 'growth' ? 1.2 : 1)));

  const formatPrice = (val: number) => {
    if (currency === 'INR') {
      return `₹${val.toLocaleString('en-IN')}`;
    }
    return `$${val.toLocaleString('en-US')}`;
  };

  const handleApply = () => {
    onApplyEstimateToQuote({
      serviceName: `${currentService.name} (${currentScale.label})`,
      budgetRange: `${formatPrice(totalMin)} - ${formatPrice(totalMax)}`,
      timeline: `${totalWeeks} Weeks`,
      summary: `Estimated for ${currentService.name} at ${currentScale.label} scale with ${selectedAddons.length} active add-ons.`
    });
  };

  return (
    <section id="estimator" className="py-20 lg:py-28 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Reveal */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="max-w-3xl mb-12"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 mb-2">
            <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Transparent Pricing Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display text-balance">
            Interactive Project Scope &amp; Investment Estimator
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            No vague estimates or hidden hourly markups. Configure your engineering parameters to calculate transparent sprint durations, team staffing, and initial investment ranges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
            className="lg:col-span-7 space-y-8 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl transition-colors"
          >
            {/* Step 1: Currency Toggle & Service Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  01. Select Primary Service Module
                </label>

                {/* Currency Switcher */}
                <div className="flex items-center p-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs shadow-sm">
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      currency === 'INR' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    INR (₹)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      currency === 'USD' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    USD ($)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {serviceOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedService(opt.id)}
                    className={`p-3 rounded-xl text-left border transition-all text-xs focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer ${
                      selectedService === opt.id
                        ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-slate-900 dark:text-white shadow-sm'
                        : 'bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="font-semibold text-sm mb-1">{opt.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Baseline: {currency === 'INR' ? `₹${opt.baseInr.toLocaleString('en-IN')}` : `$${opt.baseUsd.toLocaleString()}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: System Scale */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                02. Select Project Scale &amp; Architecture Depth
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['mvp', 'growth', 'enterprise'] as const).map((scaleKey) => {
                  const scale = scaleMultiplier[scaleKey];
                  return (
                    <button
                      key={scaleKey}
                      onClick={() => setSelectedScale(scaleKey)}
                      className={`p-3.5 rounded-xl text-left border transition-all text-xs focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer ${
                        selectedScale === scaleKey
                          ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-slate-900 dark:text-white shadow-sm'
                          : 'bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
                        {scale.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                        {scale.team}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-on Capabilities */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                03. Optional Strategic Add-ons
              </label>

              <div className="space-y-2">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  const priceStr = currency === 'INR' ? `+₹${addon.inr.toLocaleString('en-IN')}` : `+$${addon.usd}`;

                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors text-xs ${
                        isChecked 
                          ? 'bg-white dark:bg-slate-950 border-blue-500 dark:border-blue-500/60 text-slate-900 dark:text-white shadow-sm' 
                          : 'bg-white/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 dark:border-slate-700'
                        }`}>
                          {isChecked && <Check className="w-3 h-3" />}
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{addon.name}</span>
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">{priceStr}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Real-time Calculation Summary Card with Reveal */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2, ease: easeCurve }}
            className="lg:col-span-5 sticky top-24"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 p-6 sm:p-8 backdrop-blur-md shadow-xl dark:shadow-2xl space-y-6 transition-colors">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Estimated Sprint Matrix
                </span>
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Real-time Calculation</span>
                </span>
              </div>

              {/* Estimated Budget Range */}
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">
                  Estimated Investment Range:
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight tabular-nums">
                  {formatPrice(totalMin)} – {formatPrice(totalMax)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  *Excludes third-party API / cloud infrastructure pass-through fees.
                </div>
              </div>

              {/* Delivery Specifications */}
              <div className="space-y-3.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs">
                <div className="flex items-start justify-between">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Projected Turnaround</span>
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                    {totalWeeks} Weeks
                  </span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Team Staffing</span>
                  </span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 text-right max-w-[200px]">
                    {currentScale.team}
                  </span>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Code Ownership</span>
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    100% Client IP Transfer
                  </span>
                </div>
              </div>

              {/* Apply & Lock In Button */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <button
                  onClick={handleApply}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-lg shadow-blue-600/30 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
                >
                  <span>Apply Estimate to Formal Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-2">
                  No commitment required. Opens project scoping inquiry form.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
