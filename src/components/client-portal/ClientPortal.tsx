import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ExternalLink, 
  Copy, 
  Check, 
  Clock, 
  Calendar, 
  FileText, 
  FileCode, 
  FileSpreadsheet, 
  Layers, 
  MessageSquare, 
  Send, 
  UploadCloud, 
  Download, 
  Eye, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ChevronDown, 
  Search, 
  User, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  Sun, 
  Moon,
  RefreshCw,
  FolderKanban,
  CheckCheck,
  LayoutGrid,
  List
} from 'lucide-react';
import { 
  ClientProject, 
  ProjectMilestone, 
  ProjectDocument, 
  UpdateRequest, 
  DocumentCategory, 
  FileType 
} from '../../types/clientPortal';
import { INITIAL_CLIENT_PROJECTS } from '../../data/mockClientData';
import { DocumentPreviewModal } from './DocumentPreviewModal';
import { DocumentThumbnail } from './DocumentThumbnail';
import { RequestUpdateModal } from './RequestUpdateModal';
import { UploadDocumentModal } from './UploadDocumentModal';
import { ToastContainer, ToastMessage } from './Toast';

interface ClientPortalProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onBackToWebsite: () => void;
}

export const ClientPortal: React.FC<ClientPortalProps> = ({
  theme,
  onToggleTheme,
  onBackToWebsite
}) => {
  // Load projects from localStorage or default
  const [projects, setProjects] = useState<ClientProject[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('techsakha_client_projects');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // fallback
        }
      }
    }
    return INITIAL_CLIENT_PROJECTS;
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'prj-apex-2026');
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'requests' | 'sprints'>('overview');
  
  // Documents search & filter
  const [docCategoryFilter, setDocCategoryFilter] = useState<DocumentCategory>('All');
  const [docSearchQuery, setDocSearchQuery] = useState('');
  const [docViewMode, setDocViewMode] = useState<'grid' | 'table'>('grid');

  // Requests filter
  const [requestStatusFilter, setRequestStatusFilter] = useState<'all' | 'pending' | 'in_review' | 'resolved'>('all');

  // Modals state
  const [previewingDoc, setPreviewingDoc] = useState<ProjectDocument | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Expanded milestones in overview
  const [expandedMilestones, setExpandedMilestones] = useState<Record<string, boolean>>({
    'ms-4': true,
    'ms-5': true
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [stagingCopied, setStagingCopied] = useState(false);

  // Sync projects to localStorage
  useEffect(() => {
    localStorage.setItem('techsakha_client_projects', JSON.stringify(projects));
  }, [projects]);

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const showToast = (type: 'success' | 'info' | 'error', title: string, message?: string) => {
    const newToast: ToastMessage = {
      id: `${Date.now()}-${Math.random()}`,
      type,
      title,
      message
    };
    setToasts(prev => [...prev, newToast]);
  };

  const handleDismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleCopyStaging = () => {
    if (!activeProject.stagingUrl) return;
    navigator.clipboard.writeText(activeProject.stagingUrl);
    setStagingCopied(true);
    showToast('success', 'Staging Link Copied', activeProject.stagingUrl);
    setTimeout(() => setStagingCopied(false), 2000);
  };

  const handleCopyDocLink = (doc: ProjectDocument) => {
    navigator.clipboard.writeText(window.location.origin + window.location.pathname + `#doc-${doc.id}`);
    showToast('info', 'Document Link Copied', `Direct link to "${doc.title}" copied.`);
  };

  const handleDownloadDoc = (doc: ProjectDocument) => {
    showToast('success', `Downloading ${doc.title}`, `Version ${doc.version} · ${doc.fileSize} package initialized.`);
  };

  const toggleMilestoneExpand = (id: string) => {
    setExpandedMilestones(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Submit update request
  const handleCreateUpdateRequest = (newReqData: Omit<UpdateRequest, 'id' | 'createdAt' | 'status'>) => {
    const newRequest: UpdateRequest = {
      ...newReqData,
      id: `req-${Date.now()}`,
      createdAt: 'Just now',
      status: 'pending'
    };

    setProjects(prevProjects => 
      prevProjects.map(p => {
        if (p.id === activeProject.id) {
          const updatedRequests = [newRequest, ...p.updateRequests];
          const updatedActivities = [
            {
              id: `act-${Date.now()}`,
              timestamp: 'Just now',
              actor: 'Client Request Submitted',
              action: `New Update Request: "${newRequest.subject}"`,
              type: 'meeting' as const
            },
            ...p.activities
          ];
          return {
            ...p,
            updateRequests: updatedRequests,
            activities: updatedActivities
          };
        }
        return p;
      })
    );

    showToast('success', 'Update Request Sent', `Your query has been dispatched directly to ${newReqData.assignedTo}.`);

    // Simulated automated acknowledgment from the Project Manager after 1.8 seconds
    setTimeout(() => {
      setProjects(prevProjects =>
        prevProjects.map(p => {
          if (p.id === activeProject.id) {
            return {
              ...p,
              updateRequests: p.updateRequests.map(r => {
                if (r.id === newRequest.id) {
                  return {
                    ...r,
                    status: 'in_review',
                    response: {
                      author: activeProject.projectManager.name,
                      role: activeProject.projectManager.role,
                      message: `Acknowledged! I have received your request regarding "${newRequest.subject}" and looped in our engineering lead (${activeProject.leadArchitect.name}). We are preparing the exact status update for you.`,
                      respondedAt: 'Just now'
                    }
                  };
                }
                return r;
              })
            };
          }
          return p;
        })
      );
      showToast('info', 'Team Acknowledgment', `${activeProject.projectManager.name} acknowledged your update request.`);
    }, 1800);
  };

  // Upload shared document
  const handleUploadDocument = (newDocData: Omit<ProjectDocument, 'id' | 'updatedDate'>) => {
    const newDoc: ProjectDocument = {
      ...newDocData,
      id: `doc-${Date.now()}`,
      updatedDate: 'Today'
    };

    setProjects(prevProjects =>
      prevProjects.map(p => {
        if (p.id === activeProject.id) {
          const updatedDocuments = [newDoc, ...p.documents];
          const updatedActivities = [
            {
              id: `act-${Date.now()}`,
              timestamp: 'Just now',
              actor: `${newDoc.author} (Uploaded)`,
              action: `Added document: "${newDoc.title}" (${newDoc.category})`,
              type: 'doc' as const
            },
            ...p.activities
          ];
          return {
            ...p,
            documents: updatedDocuments,
            activities: updatedActivities
          };
        }
        return p;
      })
    );

    showToast('success', 'Document Shared', `"${newDoc.title}" added to project documents.`);
  };

  // Filtered documents
  const filteredDocuments = activeProject.documents.filter(doc => {
    const matchesCategory = docCategoryFilter === 'All' || doc.category === docCategoryFilter;
    const matchesSearch = docSearchQuery === '' || 
      doc.title.toLowerCase().includes(docSearchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(docSearchQuery.toLowerCase()) ||
      doc.author.toLowerCase().includes(docSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filtered requests
  const filteredRequests = activeProject.updateRequests.filter(req => {
    if (requestStatusFilter === 'all') return true;
    return req.status === requestStatusFilter;
  });

  const getDocIcon = (type: FileType) => {
    switch (type) {
      case 'code':
        return <FileCode className="w-5 h-5 text-indigo-500 shrink-0" />;
      case 'sheet':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-500 shrink-0" />;
      case 'figma':
        return <Layers className="w-5 h-5 text-purple-500 shrink-0" />;
      case 'pdf':
      case 'doc':
      default:
        return <FileText className="w-5 h-5 text-blue-500 shrink-0" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Client Portal Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Left: Brand + Back to Site */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToWebsite}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Agency Site</span>
              <span className="sm:hidden">Site</span>
            </button>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display">
                TechSakha
              </span>
              <span className="text-slate-400 text-xs font-mono">/</span>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
                Client Portal
              </span>
            </div>
          </div>

          {/* Center: Project Switcher */}
          <div className="flex items-center gap-2">
            <label htmlFor="project-select" className="text-xs text-slate-500 dark:text-slate-400 hidden md:inline">
              Active Project:
            </label>
            <div className="relative">
              <select
                id="project-select"
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="pl-3 pr-8 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer appearance-none max-w-[200px] sm:max-w-xs truncate"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.code})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsRequestModalOpen(true)}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Request Update</span>
            </button>

            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Project Header Banner & Executive Health */}
        <section className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden transition-colors">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-medium text-blue-600 dark:text-blue-400">{activeProject.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.clientCompany}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                  <span className={`w-2 h-2 rounded-full ${activeProject.health === 'Ahead of Schedule' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                  {activeProject.health}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.status}</span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">
                {activeProject.name}
              </h1>

              <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-4 pt-1">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Timeline: {activeProject.startDate} – {activeProject.targetDeliveryDate}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Next Milestone Target: {activeProject.nextMilestoneDate}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions (Staging & Team) */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              {activeProject.stagingUrl && (
                <div className="flex items-center gap-2">
                  <a
                    href={activeProject.stagingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    <span>Open Staging Build</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={handleCopyStaging}
                    title="Copy Staging URL"
                    className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    {stagingCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}

              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5 text-blue-500" />
                <span>Share New Document</span>
              </button>
            </div>
          </div>

          {/* High-Level Metric Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            {/* Overall Completion */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>Overall Completion</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{activeProject.overallProgress}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${activeProject.overallProgress}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-400 mt-1.5">
                {activeProject.milestones.filter(m => m.status === 'completed').length} of {activeProject.milestones.length} major milestones completed
              </div>
            </div>

            {/* Current Active Sprint */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Current Cycle</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">{activeProject.currentSprint}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{activeProject.completedTasksInSprint} of {activeProject.totalTasksInSprint} sprint tasks done</span>
              </div>
            </div>

            {/* Next Milestone */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Next Milestone</div>
              <div className="font-bold text-slate-900 dark:text-white text-xs truncate" title={activeProject.nextMilestone}>
                {activeProject.nextMilestone}
              </div>
              <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Due {activeProject.nextMilestoneDate}</span>
              </div>
            </div>

            {/* Primary PM Contact */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Assigned TechSakha PM</div>
              <div className="font-bold text-slate-900 dark:text-white text-xs truncate">
                {activeProject.projectManager.name}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-3">
                <a 
                  href={`mailto:${activeProject.projectManager.email}`} 
                  className="hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                >
                  <Mail className="w-3 h-3" />
                  <span>Email</span>
                </a>
                <a 
                  href={`tel:${activeProject.projectManager.phone}`} 
                  className="hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Navigation (Segmented Control conforming to zero-pill constitution) */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Milestones &amp; Progress
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'documents'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Shared Documents</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {activeProject.documents.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'requests'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Update Requests</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {activeProject.updateRequests.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('sprints')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'sprints'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Engineering Team &amp; SLA
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Client Workspace Verified</span>
          </div>
        </div>

        {/* TAB 1: OVERVIEW & MILESTONES */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 8 Cols: Detailed Milestones Checklist */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Project Phases &amp; Milestones Breakdown
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Click any milestone to view detailed deliverables, acceptance notes, and sign-offs.
                  </p>
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  {activeProject.milestones.filter(m => m.status === 'completed').length}/{activeProject.milestones.length} Completed
                </div>
              </div>

              <div className="space-y-3">
                {activeProject.milestones.map((ms, index) => {
                  const isExpanded = expandedMilestones[ms.id] || false;
                  return (
                    <div
                      key={ms.id}
                      className={`rounded-xl border transition-colors overflow-hidden ${
                        ms.status === 'completed'
                          ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                          : ms.status === 'in-progress'
                          ? 'bg-white dark:bg-slate-900 border-blue-500/50 dark:border-blue-500/40 shadow-xs'
                          : 'bg-slate-50/60 dark:bg-slate-950/40 border-slate-200/80 dark:border-slate-800/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleMilestoneExpand(ms.id)}
                        className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          {/* Status Icon */}
                          <div className="mt-0.5 shrink-0">
                            {ms.status === 'completed' ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            ) : ms.status === 'in-progress' ? (
                              <div className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[10px] text-slate-400">
                                {index + 1}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                              <span>{ms.phase}</span>
                              <span aria-hidden="true">·</span>
                              <span>{ms.startDate} – {ms.targetDate}</span>
                            </div>
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                              {ms.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right hidden sm:block">
                            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                              {ms.progress}%
                            </span>
                            <div className="w-16 bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                              <div 
                                className={`h-full rounded-full ${ms.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                style={{ width: `${ms.progress}%` }}
                              />
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Details */}
                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-3 bg-slate-50/50 dark:bg-slate-950/30">
                          <div>
                            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              Sprint Deliverables &amp; Acceptance Criteria:
                            </div>
                            <ul className="space-y-1.5 pl-1">
                              {ms.deliverables.map((item, dIdx) => (
                                <li key={dIdx} className="flex items-start gap-2">
                                  <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${ms.status === 'completed' ? 'text-emerald-500' : 'text-blue-500'}`} />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {ms.notes && (
                            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                              <span className="font-semibold text-slate-800 dark:text-slate-200">Engineering Note: </span>
                              {ms.notes}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Cols: Live Engineering Activity & Fast Contacts */}
            <div className="lg:col-span-4 space-y-6">
              {/* Activity Log */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    <Activity className="w-3.5 h-3.5 text-blue-500" />
                    <span>Engineering Activity Log</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Live Sync</span>
                </div>

                <div className="space-y-4">
                  {activeProject.activities.map((act) => (
                    <div key={act.id} className="relative pl-5 border-l border-slate-200 dark:border-slate-800 text-xs">
                      <div className="w-2 h-2 rounded-full bg-blue-500 absolute -left-1 top-1.5" />
                      <div className="text-[10px] text-slate-400 mb-0.5">{act.timestamp}</div>
                      <div className="font-medium text-slate-800 dark:text-slate-200 leading-snug">
                        {act.action}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        By {act.actor}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Project Lead Contacts */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Your Dedicated Project Leads
                </div>

                {/* Lead Architect */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-xs text-slate-900 dark:text-white">
                        {activeProject.leadArchitect.name}
                      </div>
                      <div className="text-[11px] text-blue-600 dark:text-blue-400">
                        {activeProject.leadArchitect.role}
                      </div>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
                      {activeProject.leadArchitect.name.charAt(0)}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Hours: {activeProject.leadArchitect.availability}
                  </div>
                  <div className="flex items-center gap-3 pt-1 text-xs">
                    <a 
                      href={`mailto:${activeProject.leadArchitect.email}`}
                      className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Email</span>
                    </a>
                    <a 
                      href={`tel:${activeProject.leadArchitect.phone}`}
                      className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Direct</span>
                    </a>
                  </div>
                </div>

                {/* Project Manager */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-xs text-slate-900 dark:text-white">
                        {activeProject.projectManager.name}
                      </div>
                      <div className="text-[11px] text-blue-600 dark:text-blue-400">
                        {activeProject.projectManager.role}
                      </div>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                      {activeProject.projectManager.name.charAt(0)}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Hours: {activeProject.projectManager.availability}
                  </div>
                  <div className="flex items-center gap-3 pt-1 text-xs">
                    <a 
                      href={`mailto:${activeProject.projectManager.email}`}
                      className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Email</span>
                    </a>
                    <a 
                      href={`tel:${activeProject.projectManager.phone}`}
                      className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Direct</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SHARED DOCUMENTS */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            {/* Search & Category Filter Toolbar */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search deliverables, specs, SOWs, or audit reports..."
                  value={docSearchQuery}
                  onChange={(e) => setDocSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="flex items-center gap-2">
                {/* View Mode Toggle: Grid vs Table */}
                <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setDocViewMode('grid')}
                    title="Thumbnail Grid View"
                    className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                      docViewMode === 'grid'
                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                    }`}
                    aria-label="Thumbnail Grid View"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDocViewMode('table')}
                    title="Compact List View"
                    className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                      docViewMode === 'table'
                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                    }`}
                    aria-label="Compact List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => setIsUploadModalOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer whitespace-nowrap"
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Upload Document</span>
                </button>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-1.5 pb-1">
              {(['All', 'SOW & Contracts', 'Architecture & Tech Specs', 'Design & Prototypes', 'QA & Audits', 'API Docs & Credentials', 'Billing & Invoices'] as DocumentCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setDocCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    docCategoryFilter === cat
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Document Render: Thumbnail Grid vs Compact Table */}
            {filteredDocuments.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">No documents match your query</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Try adjusting the filter or search term, or upload a new document.
                </p>
              </div>
            ) : docViewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setPreviewingDoc(doc)}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-blue-500/50 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      {/* Visual File Thumbnail Preview (PDF sheet, UI mockups, Sheets grid, or Code snippet) */}
                      <DocumentThumbnail document={doc} className="mb-4" />

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-blue-600 dark:text-blue-400">{doc.category}</span>
                          <span className="font-mono text-slate-400">{doc.fileSize}</span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {doc.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          {doc.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3.5 mt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div className="text-[10px] text-slate-400 truncate">
                        {doc.version} · {doc.updatedDate}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setPreviewingDoc(doc)}
                          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors cursor-pointer"
                          title="Quick Preview"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                        <button
                          onClick={() => handleDownloadDoc(doc)}
                          className="p-1.5 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Download Document"
                          aria-label="Download Document"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Compact Table View with Click-To-Preview */
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
                    <thead className="bg-slate-50 dark:bg-slate-950 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="py-3 px-4">Document Title</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Type</th>
                        <th className="py-3 px-4">Version</th>
                        <th className="py-3 px-4">Size</th>
                        <th className="py-3 px-4">Updated</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredDocuments.map((doc) => (
                        <tr 
                          key={doc.id}
                          onClick={() => setPreviewingDoc(doc)}
                          className="hover:bg-blue-50/40 dark:hover:bg-blue-950/20 cursor-pointer transition-colors group"
                        >
                          <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
                              {getDocIcon(doc.fileType)}
                            </div>
                            <span className="truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors max-w-sm">
                              {doc.title}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">{doc.category}</td>
                          <td className="py-3.5 px-4 font-mono uppercase text-[11px] font-bold text-slate-600 dark:text-slate-300">{doc.fileType}</td>
                          <td className="py-3.5 px-4 font-mono text-slate-500">{doc.version}</td>
                          <td className="py-3.5 px-4 font-mono text-slate-500">{doc.fileSize}</td>
                          <td className="py-3.5 px-4 text-slate-500">{doc.updatedDate}</td>
                          <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => setPreviewingDoc(doc)}
                                className="px-2.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Preview</span>
                              </button>
                              <button
                                onClick={() => handleDownloadDoc(doc)}
                                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded cursor-pointer"
                                title="Download"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: UPDATE REQUESTS & COMMUNICATIONS */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            {/* Header Action Banner */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Client Inquiry &amp; Update Requests Channel
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Need a sprint demo, architecture review, or feature add-on? Submit a request with guaranteed sub-2 hour SLA acknowledgment.
                </p>
              </div>

              <button
                onClick={() => setIsRequestModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer shrink-0"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>New Update Request</span>
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5">
              {(['all', 'pending', 'in_review', 'resolved'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setRequestStatusFilter(st)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer capitalize ${
                    requestStatusFilter === st
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* Requests List */}
            {filteredRequests.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <MessageSquare className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">No requests in this view</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Submit a new request to coordinate directly with your TechSakha project team.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
                  >
                    {/* Inquiry Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[10px]">
                          {req.requestType.replace('_', ' ')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{req.createdAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600 dark:text-slate-300">Priority: {req.priority}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs">
                        <span className={`w-2 h-2 rounded-full ${
                          req.status === 'resolved' 
                            ? 'bg-emerald-500' 
                            : req.status === 'in_review' 
                            ? 'bg-amber-500' 
                            : 'bg-blue-500'
                        }`} />
                        <span className="font-medium text-slate-700 dark:text-slate-300 capitalize">
                          {req.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Inquiry Body */}
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                        {req.subject}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {req.description}
                      </p>
                    </div>

                    {/* TechSakha Response Block */}
                    {req.response ? (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <CheckCheck className="w-4 h-4 text-emerald-500" />
                            <span className="font-bold text-slate-900 dark:text-white">{req.response.author}</span>
                            <span className="text-slate-400 text-[11px]">({req.response.role})</span>
                          </div>
                          <span className="text-[10px] text-slate-400">{req.response.respondedAt}</span>
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {req.response.message}
                        </p>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/50 dark:border-blue-900/40 text-[11px] text-blue-700 dark:text-blue-300 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>Dispatched to {req.assignedTo}. Average response time: under 2 hours.</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SPRINT TIMELINE & ENGINEERING SLA */}
        {activeTab === 'sprints' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Sprint Cadence &amp; Agile Methodology
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  TechSakha runs disciplined 2-week agile sprints with bi-weekly demo calls, automated continuous integration tests, and staging review deployments. Every sprint deliverable must pass automated linting, security audits, and client sign-off before merging into main.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Sprint Duration</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">2 Weeks / Sprint</div>
                    <div className="text-[11px] text-slate-500 mt-1">Review call on alternating Fridays</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Deployment Frequency</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Daily to Staging</div>
                    <div className="text-[11px] text-slate-500 mt-1">Automated CI/CD GitHub Actions</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Warranty Period</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">60 Days Post-Launch</div>
                    <div className="text-[11px] text-slate-500 mt-1">24/7 SLA hotfix monitoring</div>
                  </div>
                </div>
              </div>

              {/* Service Level Agreement */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Technical Service Level Agreements (SLA)
                </h2>
                <div className="space-y-3 text-xs">
                  <div className="flex items-start justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 gap-4">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Severity 1: Staging / Production Outage</div>
                      <div className="text-slate-500 text-[11px]">System offline or critical checkout failure</div>
                    </div>
                    <div className="text-right font-mono font-bold text-rose-600 dark:text-rose-400 shrink-0">
                      &lt; 1 Hour Response
                    </div>
                  </div>

                  <div className="flex items-start justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 gap-4">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Severity 2: Feature Degradation or Query</div>
                      <div className="text-slate-500 text-[11px]">Subsystem bug with active workaround</div>
                    </div>
                    <div className="text-right font-mono font-bold text-amber-600 dark:text-amber-400 shrink-0">
                      &lt; 4 Hours Response
                    </div>
                  </div>

                  <div className="flex items-start justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 gap-4">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Severity 3: General Question or Scope Inquiry</div>
                      <div className="text-slate-500 text-[11px]">Documentation or minor cosmetic feedback</div>
                    </div>
                    <div className="text-right font-mono font-bold text-blue-600 dark:text-blue-400 shrink-0">
                      &lt; 24 Hours Response
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Repository & Infrastructure Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Code Repository &amp; Assets
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">GitHub Organization</div>
                    <div className="font-mono text-slate-800 dark:text-slate-200 break-all mt-0.5">
                      {activeProject.repoAccess || 'github.com/techsakha-org/private'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Figma Workspace</div>
                    <div className="font-mono text-slate-800 dark:text-slate-200 break-all mt-0.5">
                      {activeProject.figmaUrl || 'figma.com/@techsakha-design'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">IP Assignment Status</div>
                    <div className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Transfers 100% upon Milestone Settlement</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Need direct escalation? */}
              <div className="p-5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 text-xs space-y-3">
                <div className="font-bold text-slate-900 dark:text-white">
                  Executive Escalations Desk
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  For immediate executive escalation or contract discussions, reach directly out to TechSakha Managing Operations:
                </p>
                <div className="space-y-1 font-medium text-slate-800 dark:text-slate-200">
                  <div>+91 75997 00022 / +91 75997 00033</div>
                  <div className="text-blue-600 dark:text-blue-400">info@techsakha.com</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer in Portal */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-6 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} TechSakha Client Portal</span>
            <span aria-hidden="true">·</span>
            <span>All shared data is confidential and encrypted</span>
          </div>

          <button
            onClick={onBackToWebsite}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Return to Public Website →
          </button>
        </div>
      </footer>

      {/* Modals */}
      <DocumentPreviewModal
        document={previewingDoc}
        allDocuments={filteredDocuments}
        onSelectDocument={(doc) => setPreviewingDoc(doc)}
        onClose={() => setPreviewingDoc(null)}
        onDownload={handleDownloadDoc}
        onCopyLink={handleCopyDocLink}
      />

      <RequestUpdateModal
        isOpen={isRequestModalOpen}
        projectId={activeProject.id}
        projectName={activeProject.name}
        leadArchitectName={activeProject.leadArchitect.name}
        projectManagerName={activeProject.projectManager.name}
        onClose={() => setIsRequestModalOpen(false)}
        onSubmit={handleCreateUpdateRequest}
      />

      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUploadDocument}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={handleDismissToast}
      />
    </div>
  );
};
