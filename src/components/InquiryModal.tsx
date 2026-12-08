import React, { useState } from 'react';
import { X, CheckCircle2, Send, Lock, Copy, Check } from 'lucide-react';
import { SERVICE_MODULES } from '../data/content';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledModule?: string;
  prefilledBudget?: string;
  prefilledTimeline?: string;
  prefilledSummary?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  prefilledModule = '',
  prefilledBudget = '',
  prefilledTimeline = '',
  prefilledSummary = ''
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceModule: prefilledModule || SERVICE_MODULES[0].title,
    budgetRange: prefilledBudget || 'Standard ($2k - $5k / ₹1.5L - ₹4L)',
    timeline: prefilledTimeline || 'Flexible (3-6 weeks)',
    notes: prefilledSummary ? `Calculated Scope: ${prefilledSummary}` : ''
  });

  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      const generatedId = `TS-EST-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedId(generatedId);
      setLoading(false);
    }, 400);
  };

  const handleCopy = () => {
    if (!submittedId) return;
    navigator.clipboard?.writeText(submittedId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleModalClose = () => {
    setSubmittedId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 shadow-2xl transition-colors"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={handleModalClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedId ? (
          /* Confirmation Screen */
          <div className="py-6 text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
              Formal Proposal Dispatched
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
              Your inquiry has been registered in the TechSakha engineering pipeline. A Senior Architect will review your scope requirements and schedule a 20-minute alignment call.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-left space-y-2 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-850">
                <span className="text-slate-500 dark:text-slate-400">Tracking Reference:</span>
                <span className="font-mono text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1.5">
                  {submittedId}
                  <button 
                    onClick={handleCopy}
                    className="p-1 hover:text-slate-900 dark:hover:text-white transition-colors" 
                    title="Copy Ticket ID"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Module:</span>
                <span className="text-slate-900 dark:text-white font-medium">{formData.serviceModule}</span>
              </div>
              {formData.budgetRange && (
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Estimated Range:</span>
                  <span className="text-slate-700 dark:text-slate-200 font-mono">{formData.budgetRange}</span>
                </div>
              )}
            </div>

            <div className="pt-4">
              <button
                onClick={handleModalClose}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form Content */
          <>
            <div className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
              Direct Technical Scoping
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
              Request Project Proposal &amp; NDA
            </h3>

            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Provide project details to receive an itemized technical sprint breakdown and commercial quote from TechSakha.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivera"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 or international"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Primary Service Module
                </label>
                <select
                  value={formData.serviceModule}
                  onChange={(e) => setFormData({ ...formData, serviceModule: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                >
                  {SERVICE_MODULES.map((m) => (
                    <option key={m.id} value={m.title}>
                      Module {m.number}: {m.title}
                    </option>
                  ))}
                  <option value="Custom Multi-Module Suite">Full Multi-Module Engineering Suite</option>
                </select>
              </div>

              {formData.budgetRange && (
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Pre-Configured Scope:</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400 font-semibold">{formData.budgetRange}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Specification Notes &amp; Objectives
                </label>
                <textarea
                  rows={3}
                  placeholder="Outline key requirements, current tech stack, integration needs, or goals..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-lg shadow-blue-600/30 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Registering Architecture Inquiry...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Scope Proposal &amp; Technical Consultation</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-2.5">
                  <Lock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                  <span>Strict Confidentiality &amp; NDA Protection Guaranteed</span>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
