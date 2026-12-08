import React, { useState } from 'react';
import { ArrowUp, Phone, Mail, MapPin, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { SERVICE_MODULES } from '../data/content';

interface FooterProps {
  onOpenQuoteModal: (serviceName?: string) => void;
  onOpenClientPortal?: () => void;
  onOpenProducts?: (initialTab?: 'sheets' | 'meet') => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onOpenQuoteModal, 
  onOpenClientPortal,
  onOpenProducts
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setLoading(true);
    setTimeout(() => {
      setSubscribed(true);
      setLoading(false);
    }, 400);
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 text-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Signup Banner Section */}
        <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden transition-colors">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Text & Pitch */}
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TechSakha Insights &amp; Updates</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display">
                Subscribe for Engineering Blueprints &amp; Product Updates
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Get bi-weekly briefings on modern web architectures, enterprise ERP automation, Google 360° spatial walkthroughs, and startup scaling lessons. Zero marketing fluff.
              </p>
            </div>

            {/* Form / Confirmation Box */}
            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs animate-fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold block">You're on the list!</span>
                    <span className="text-[11px] opacity-90">Thank you for subscribing. Check your inbox for our architectural handbook.</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        placeholder="Enter your work email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shadow-sm shadow-blue-600/20 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Subscribing...</span>
                      ) : (
                        <>
                          <span>Subscribe</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    <span>1,800+ engineers &amp; founders enrolled</span>
                    <span>No spam. Unsubscribe anytime.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-display flex items-baseline">
              TechSakha<span className="text-blue-600 dark:text-blue-500 text-3xl leading-none">.</span>
            </a>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed max-w-sm">
              Menace TechSakha Services Private Limited. An award-winning software engineering and digital transformation company delivering web platforms, enterprise ERP, mobile apps, and Google 360° virtual tours since 2017.
            </p>
            <div className="pt-2 text-slate-500 dark:text-slate-400 space-y-1">
              <div>CIN: Registered under Companies Act, Govt. of India</div>
              <div>DPIIT Recognized StartupIndia Entity</div>
            </div>
          </div>

          {/* Service Modules Navigation */}
          <div>
            <div className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-[11px] mb-3">
              Service Modules
            </div>
            <ul className="space-y-2">
              {SERVICE_MODULES.slice(0, 5).map((m) => (
                <li key={m.id}>
                  <button
                    onClick={() => onOpenQuoteModal(m.title)}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {m.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions & Products */}
          <div>
            <div className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-[11px] mb-3">
              Proprietary Solutions
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Vedmarg EdTech Cloud ERP
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Google 360° Street View Tours
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Healthcare Telemedicine Suite
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Fleet Telematics Logistics
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Interactive Scope Estimator
                </a>
              </li>
              {onOpenProducts && (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenProducts('sheets')}
                      className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>TechSheets (Cloud Spreadsheets)</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenProducts('meet')}
                      className="text-blue-600 dark:text-blue-400 font-semibold hover:underline transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>TechMeet (HD Video Conferencing)</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </li>
                </>
              )}
              {onOpenClientPortal && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenClientPortal}
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Client Portal &amp; Project Tracker</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Regional Studios & Contact */}
          <div>
            <div className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-[11px] mb-3">
              Delivery Centers
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>Sector 2, Meerut, UP 250001, India</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>Connaught Place, New Delhi 110001, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>+91 75997 00022</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>info@techsakha.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} TechSakha (Menace TechSakha Services Pvt. Ltd.). All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Google Street View Trusted Agency</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
