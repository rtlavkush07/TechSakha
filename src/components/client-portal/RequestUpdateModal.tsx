import React, { useState } from 'react';
import { X, Send, Sparkles, MessageSquare, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { RequestType, RequestPriority, UpdateRequest } from '../../types/clientPortal';

interface RequestUpdateModalProps {
  isOpen: boolean;
  projectId: string;
  projectName: string;
  leadArchitectName: string;
  projectManagerName: string;
  onClose: () => void;
  onSubmit: (request: Omit<UpdateRequest, 'id' | 'createdAt' | 'status'>) => void;
}

const TEMPLATES: { label: string; type: RequestType; subject: string; desc: string; priority: RequestPriority }[] = [
  {
    label: 'Sprint Progress Briefing',
    type: 'sprint_status',
    subject: 'Request for current sprint progress summary & staging walkthrough',
    desc: 'Could you share an update on the deliverables planned for the current sprint, any blockers encountered, and when we can review the latest build on staging?',
    priority: 'medium'
  },
  {
    label: 'Schedule Demo Review Call',
    type: 'schedule_review',
    subject: 'Schedule 30-min milestone review call with engineering lead',
    desc: 'Our leadership team would like to schedule a 30-minute video walkthrough of the recent milestone deliverables and discuss next sprint targets.',
    priority: 'medium'
  },
  {
    label: 'Scope / Feature Add-on',
    type: 'scope_adjustment',
    subject: 'Scope adjustment inquiry: potential feature enhancement',
    desc: 'We are evaluating an additional integration module for our current project. We would appreciate an estimate on feasibility, timeline impact, and cost addendum.',
    priority: 'medium'
  },
  {
    label: 'Technical / Architecture Query',
    type: 'technical_query',
    subject: 'Technical inquiry regarding third-party API keys and environments',
    desc: 'Our internal IT team has a question regarding database access / API webhook credentials. Please provide technical guidance.',
    priority: 'low'
  },
  {
    label: 'Urgent Staging / Blocker Issue',
    type: 'urgent_blocker',
    subject: 'Urgent issue detected on staging environment build',
    desc: 'While testing the latest staging build, we encountered a blocker issue. Please review immediately.',
    priority: 'urgent'
  }
];

export const RequestUpdateModal: React.FC<RequestUpdateModalProps> = ({
  isOpen,
  projectId,
  projectName,
  leadArchitectName,
  projectManagerName,
  onClose,
  onSubmit
}) => {
  const [requestType, setRequestType] = useState<RequestType>('sprint_status');
  const [priority, setPriority] = useState<RequestPriority>('medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState<string>(`PM: ${projectManagerName}`);

  if (!isOpen) return null;

  const handleApplyTemplate = (tmpl: typeof TEMPLATES[0]) => {
    setRequestType(tmpl.type);
    setSubject(tmpl.subject);
    setDescription(tmpl.desc);
    setPriority(tmpl.priority);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    onSubmit({
      projectId,
      requestType,
      subject: subject.trim(),
      description: description.trim(),
      priority,
      assignedTo: assignedTo || projectManagerName
    });

    // Reset fields
    setSubject('');
    setDescription('');
    setRequestType('sprint_status');
    setPriority('medium');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl my-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50/70 dark:bg-slate-950/50">
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-semibold mb-1">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Dedicated Project Channel</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Request Project Update or Inquiry
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Directly dispatched to your assigned TechSakha project lead ({projectManagerName} &amp; {leadArchitectName}).
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Template Selector */}
        <div className="px-5 sm:px-6 pt-5">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-blue-500" />
            <span>Quick Presets</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.label}
                type="button"
                onClick={() => handleApplyTemplate(tmpl)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/50 dark:hover:text-blue-400 transition-colors border border-slate-200/60 dark:border-slate-700/60 cursor-pointer"
              >
                {tmpl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Inquiry Category
              </label>
              <select
                value={requestType}
                onChange={(e) => setRequestType(e.target.value as RequestType)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="sprint_status">Sprint Status &amp; Progress</option>
                <option value="schedule_review">Schedule Demo / Milestone Call</option>
                <option value="scope_adjustment">Scope Add-on / Feature Inquiry</option>
                <option value="technical_query">Technical Architecture / API Guidance</option>
                <option value="urgent_blocker">Urgent Testing Blocker</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Urgency Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as RequestPriority)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="low">Standard / Non-urgent (24-48h SLA)</option>
                <option value="medium">Normal Priority (Within 4-8h)</option>
                <option value="high">High Priority (Within 2-4h)</option>
                <option value="urgent">Urgent Blocker (Immediate alert to PM)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Subject / Brief Title
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Inquire about Sprint 6 progress & UAT deployment date"
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Detailed Inquiry / Request Details
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please provide specific questions, reference documents, or staging URLs you would like the team to address..."
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 resize-none leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Route Directly To
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label 
                className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                  assignedTo.includes(projectManagerName) 
                    ? 'border-blue-500/80 bg-blue-50/40 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300' 
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <input
                  type="radio"
                  name="assignee"
                  checked={assignedTo.includes(projectManagerName)}
                  onChange={() => setAssignedTo(`${projectManagerName} (Senior PM)`)}
                  className="sr-only"
                />
                <span className="font-medium truncate">{projectManagerName}</span>
                <span className="text-[10px] opacity-75">· PM</span>
              </label>

              <label 
                className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                  assignedTo.includes(leadArchitectName) 
                    ? 'border-blue-500/80 bg-blue-50/40 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300' 
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <input
                  type="radio"
                  name="assignee"
                  checked={assignedTo.includes(leadArchitectName)}
                  onChange={() => setAssignedTo(`${leadArchitectName} (Lead Architect)`)}
                  className="sr-only"
                />
                <span className="font-medium truncate">{leadArchitectName}</span>
                <span className="text-[10px] opacity-75">· Tech Lead</span>
              </label>
            </div>
          </div>

          {/* Footer buttons */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>Average response time: &lt; 2 hours</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-4.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Update Request</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
