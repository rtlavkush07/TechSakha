import React, { useState, useEffect } from 'react';
import { 
  X, 
  Download, 
  FileText, 
  FileCode, 
  FileSpreadsheet, 
  Layers, 
  Share2, 
  Check, 
  Calendar, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2, 
  Copy, 
  CheckCheck,
  Eye,
  FileCheck2,
  Printer
} from 'lucide-react';
import { ProjectDocument, FileType } from '../../types/clientPortal';

interface DocumentPreviewModalProps {
  document: ProjectDocument | null;
  allDocuments?: ProjectDocument[];
  onClose: () => void;
  onDownload: (doc: ProjectDocument) => void;
  onCopyLink: (doc: ProjectDocument) => void;
  onSelectDocument?: (doc: ProjectDocument) => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document,
  allDocuments = [],
  onClose,
  onDownload,
  onCopyLink,
  onSelectDocument
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedColorHex, setCopiedColorHex] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset page when document changes
  useEffect(() => {
    setCurrentPage(1);
    setZoomLevel(100);
  }, [document?.id]);

  // Handle keyboard navigation (Left, Right, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!document) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrevDoc();
      } else if (e.key === 'ArrowRight') {
        handleNextDoc();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [document, allDocuments]);

  if (!document) return null;

  const currentDocIndex = allDocuments.findIndex(d => d.id === document.id);
  const totalDocs = allDocuments.length;

  const handlePrevDoc = () => {
    if (!onSelectDocument || totalDocs <= 1) return;
    const prevIndex = currentDocIndex > 0 ? currentDocIndex - 1 : totalDocs - 1;
    onSelectDocument(allDocuments[prevIndex]);
  };

  const handleNextDoc = () => {
    if (!onSelectDocument || totalDocs <= 1) return;
    const nextIndex = currentDocIndex < totalDocs - 1 ? currentDocIndex + 1 : 0;
    onSelectDocument(allDocuments[nextIndex]);
  };

  const handleCopyLink = () => {
    onCopyLink(document);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColorHex(hex);
    setTimeout(() => setCopiedColorHex(null), 2000);
  };

  const isPdf = document.fileType === 'pdf';
  const isFigma = document.fileType === 'figma';
  const isSheet = document.fileType === 'sheet';
  const isCode = document.fileType === 'code';

  // Fallback PDF pages if not explicitly provided
  const pdfPages = document.pdfPages || [
    {
      pageNumber: 1,
      title: document.title,
      subtitle: `Reference: ${document.previewContent?.referenceNumber || document.id.toUpperCase()}`,
      content: document.previewContent?.executiveSummary || document.summary,
      keyPoints: document.previewContent?.sections?.[0]?.bullets || [
        'Project: TechSakha Managed Engineering Deliverable',
        'Status: Fully Executed & Verified',
        'Repository: Secure Client Vault'
      ],
      footerNote: `Page 1 of 2 · Confidential Client Record · ${document.updatedDate}`
    },
    {
      pageNumber: 2,
      title: 'Technical Implementation & Acceptance Clauses',
      subtitle: 'Execution Terms and Quality Sign-Off',
      content: document.previewContent?.sections?.[0]?.body || 'All deliverables meet enterprise security, latency, and code coverage requirements specified in the client master agreement.',
      keyPoints: [
        'Quality Assurance: Passed automated test suites',
        'Security Review: Cryptographically sealed and audited',
        'Approved by Client Stakeholders & TechSakha Lead Architecture'
      ],
      footerNote: 'Page 2 of 2 · End of Document'
    }
  ];

  const totalPages = pdfPages.length;
  const activePdfPage = pdfPages.find(p => p.pageNumber === currentPage) || pdfPages[0];

  const getFileBadge = () => {
    switch (document.fileType) {
      case 'code':
        return <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold border border-indigo-200 dark:border-indigo-800">CODE / SPEC</span>;
      case 'sheet':
        return <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">EXCEL SHEET</span>;
      case 'figma':
        return <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold border border-purple-200 dark:border-purple-800">FIGMA UI TOKENS</span>;
      case 'pdf':
        return <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-semibold border border-rose-200 dark:border-rose-800">PDF DOCUMENT</span>;
      default:
        return <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold border border-blue-200 dark:border-blue-800">DOC</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div 
        className={`relative w-full ${isFullscreen ? 'h-full max-h-none rounded-none' : 'max-w-5xl max-h-[92vh] rounded-2xl'} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col transition-all duration-200`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-sm shrink-0">
          {/* Left: Document info & Navigation */}
          <div className="flex items-center gap-3 min-w-0">
            {totalDocs > 1 && onSelectDocument && (
              <div className="flex items-center gap-1 shrink-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 shadow-2xs">
                <button
                  onClick={handlePrevDoc}
                  title="Previous document (Left Arrow)"
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Previous document"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-mono font-medium px-1.5 text-slate-500 dark:text-slate-400">
                  {currentDocIndex + 1}/{totalDocs}
                </span>
                <button
                  onClick={handleNextDoc}
                  title="Next document (Right Arrow)"
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Next document"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                {getFileBadge()}
                <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate hidden sm:inline">
                  {document.category} · {document.version} · {document.fileSize}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                {document.title}
              </h3>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Zoom Controls for PDF / Image */}
            {isPdf && (
              <div className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 text-xs text-slate-600 dark:text-slate-300">
                <button
                  onClick={() => setZoomLevel(prev => Math.max(75, prev - 15))}
                  title="Zoom Out"
                  className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-[10px] px-1">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(140, prev + 15))}
                  title="Zoom In"
                  className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded cursor-pointer"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              onClick={handleCopyLink}
              title="Copy direct share link"
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Copy direct share link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onDownload(document)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-2xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer hidden sm:block"
              aria-label="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body: Multi-Format Viewer */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row bg-slate-100/70 dark:bg-slate-950/80">
          
          {/* ======================= CASE 1: PDF DOCUMENT VIEWER ======================= */}
          {isPdf && (
            <>
              {/* Left thumbnail strip */}
              <div className="hidden md:flex w-52 border-r border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/60 p-3 flex-col gap-3 overflow-y-auto shrink-0">
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-1">
                  Page Thumbnails ({totalPages})
                </div>
                {pdfPages.map((page) => (
                  <button
                    key={page.pageNumber}
                    onClick={() => setCurrentPage(page.pageNumber)}
                    className={`w-full p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col gap-1.5 ${
                      currentPage === page.pageNumber
                        ? 'border-blue-500 bg-white dark:bg-slate-800 shadow-sm ring-1 ring-blue-500/30'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800/60 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Page {page.pageNumber}</span>
                      {currentPage === page.pageNumber && <span className="text-[9px] font-mono text-blue-600 dark:text-blue-400 font-bold">ACTIVE</span>}
                    </div>
                    {/* Simulated mini page lines */}
                    <div className="h-16 bg-white dark:bg-slate-950 rounded border border-slate-200/60 dark:border-slate-800 p-1.5 space-y-1 overflow-hidden">
                      <div className="h-1 bg-blue-500/30 rounded w-2/3" />
                      <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                      <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-4/5" />
                      <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Main PDF Canvas */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex flex-col items-center justify-start bg-slate-200/60 dark:bg-slate-950">
                {/* PDF Page Container with Authentic A4 Ratio & Watermark */}
                <div 
                  className="w-full max-w-2xl bg-white text-slate-900 rounded-xl shadow-xl border border-slate-300/80 p-8 sm:p-12 relative flex flex-col justify-between min-h-[640px] transition-transform duration-150"
                  style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
                >
                  {/* Subtle Background Watermark Stamp */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.035] overflow-hidden">
                    <div className="transform -rotate-45 text-5xl sm:text-6xl font-black font-display text-slate-950 uppercase tracking-widest text-center">
                      TECHSAKHA · CONFIDENTIAL · CLIENT COPY
                    </div>
                  </div>

                  {/* PDF Header / Letterhead */}
                  <div className="border-b-2 border-slate-900 pb-4 mb-6 flex items-start justify-between gap-4 relative">
                    <div>
                      <div className="text-xl font-black tracking-tight text-slate-900 font-display flex items-baseline">
                        TechSakha
                        <span className="text-blue-600 text-2xl leading-none ml-0.5">.</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-0.5">
                        Menace TechSakha Services Pvt. Ltd. · ISO 9001:2015 Certified
                      </div>
                    </div>

                    <div className="text-right text-[10px] text-slate-600 font-mono space-y-0.5">
                      <div className="font-bold text-slate-900">{document.previewContent?.referenceNumber || `TS-${document.id.toUpperCase()}`}</div>
                      <div>Date: {document.updatedDate}</div>
                      <div className="text-emerald-700 font-semibold flex items-center justify-end gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>Cryptographically Verified</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Page Content */}
                  <div className="space-y-6 flex-1 text-slate-800 relative">
                    <div>
                      <div className="text-xs uppercase tracking-wider font-bold text-blue-600 mb-1">
                        Section {activePdfPage.pageNumber} · Formal Specification
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                        {activePdfPage.title}
                      </h2>
                      {activePdfPage.subtitle && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {activePdfPage.subtitle}
                        </div>
                      )}
                    </div>

                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif">
                      {activePdfPage.content}
                    </div>

                    {activePdfPage.keyPoints && activePdfPage.keyPoints.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          Key Audit Points &amp; Deliverable Bindings:
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {activePdfPage.keyPoints.map((point, kIdx) => (
                            <li key={kIdx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                              <span className="leading-snug">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Official Signatures Block on Final Page */}
                    {activePdfPage.pageNumber === totalPages && (
                      <div className="pt-6 mt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-xs">
                        <div className="space-y-1 border-r border-slate-100 pr-4">
                          <div className="text-[10px] uppercase font-bold text-slate-400">Authorized Client Signatory</div>
                          <div className="font-serif italic font-bold text-slate-800 text-sm py-1">Vikram Singhania</div>
                          <div className="text-[10px] text-slate-500">VP Operations, Apex Freight &amp; Supply Chain</div>
                          <div className="text-[9px] font-mono text-emerald-600">Digital Seal Valid · Verified via PKI</div>
                        </div>

                        <div className="space-y-1 pl-2">
                          <div className="text-[10px] uppercase font-bold text-slate-400">TechSakha Legal &amp; Delivery Desk</div>
                          <div className="font-serif italic font-bold text-slate-800 text-sm py-1">Anand Sharma</div>
                          <div className="text-[10px] text-slate-500">Managing Director, Menace TechSakha Services</div>
                          <div className="text-[9px] font-mono text-emerald-600">Seal: TECHSAKHA-CORP-VALIDATED</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* PDF Footer with Page Indicator */}
                  <div className="border-t border-slate-200 pt-3 mt-8 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span>{activePdfPage.footerNote || `Page ${activePdfPage.pageNumber} of ${totalPages}`}</span>
                    <span>Confidential Document</span>
                  </div>
                </div>

                {/* Mobile Bottom Page Switcher */}
                <div className="flex md:hidden items-center gap-3 mt-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl shadow-xs">
                  <button
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    className="p-1 rounded text-slate-600 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300 font-mono">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    className="p-1 rounded text-slate-600 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ======================= CASE 2: FIGMA / UI DESIGN TOKENS VIEWER ======================= */}
          {isFigma && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Design Tokens Banner */}
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Figma Master Design Tokens</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {document.uiTokensPreview?.designSystemName || document.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Production design tokens exported directly from Figma for React &amp; Tailwind CSS integration. Click any hex code to copy.
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-2xl font-black text-purple-600 dark:text-purple-400 font-display">
                      {document.uiTokensPreview?.componentsCount || 48}
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Verified Components</span>
                  </div>
                </div>

                {/* Color Swatches Grid with Click-To-Copy */}
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                  <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Design Palette Tokens (Click to Copy Hex)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {(document.uiTokensPreview?.colorPalette || [
                      { name: 'Primary Blue', hex: '#2563eb' },
                      { name: 'Dark Slate', hex: '#0f172a' },
                      { name: 'Fleet Amber', hex: '#f59e0b' },
                      { name: 'Success Emerald', hex: '#10b981' }
                    ]).map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCopyHex(color.hex)}
                        className="group p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-purple-500/60 transition-all text-left cursor-pointer flex flex-col justify-between h-28"
                      >
                        <div 
                          className="w-full h-12 rounded-lg shadow-inner flex items-center justify-center"
                          style={{ backgroundColor: color.hex }}
                        >
                          {copiedColorHex === color.hex && (
                            <span className="text-[10px] font-bold text-white bg-slate-950/80 px-1.5 py-0.5 rounded shadow">
                              Copied!
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">{color.name}</div>
                          <div className="text-[10px] font-mono text-slate-400 group-hover:text-purple-500 transition-colors flex items-center justify-between">
                            <span>{color.hex}</span>
                            <Copy className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Typography Scale Preview */}
                {document.uiTokensPreview?.typographyScale && (
                  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      Typography Hierarchy &amp; Spec
                    </div>
                    <div className="space-y-2">
                      {document.uiTokensPreview.typographyScale.map((scale, sIdx) => (
                        <div key={sIdx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{scale.split('/')[0]}</span>
                          <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">{scale.split('/')[1] || scale}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ======================= CASE 3: SPREADSHEET / SHEET VIEWER ======================= */}
          {isSheet && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-8">
              <div className="max-w-4xl mx-auto space-y-4">
                {/* Excel Header Strip */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{document.sheetData?.tableName || `${document.title}.xlsx`}</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">Microsoft Excel / Google Sheets Format</span>
                </div>

                {/* Interactive Spreadsheet Table */}
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
                      <thead className="bg-slate-100 dark:bg-slate-800/80 text-[11px] uppercase font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                          <th className="py-2.5 px-3 text-slate-400 font-mono w-10 text-center">#</th>
                          {(document.sheetData?.headers || ['Item', 'Description', 'Phase', 'Status', 'Total']).map((header, hIdx) => (
                            <th key={hIdx} className="py-2.5 px-4 font-semibold">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs">
                        {(document.sheetData?.rows || [
                          ['1', 'Milestone Deliverable Core', 'Phase 3', 'Settled', '₹ 2,40,000']
                        ]).map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                            <td className="py-3 px-3 text-slate-400 text-center font-sans text-[11px]">{rIdx + 1}</td>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={`py-3 px-4 ${cIdx === row.length - 1 ? 'font-bold text-slate-900 dark:text-white' : ''}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}

                        {/* Summary / Total Row */}
                        {document.sheetData?.summaryRow && (
                          <tr className="bg-emerald-50/50 dark:bg-emerald-950/20 font-bold text-emerald-900 dark:text-emerald-200 border-t-2 border-slate-200 dark:border-slate-700">
                            <td className="py-3 px-3 text-center">Σ</td>
                            {document.sheetData.summaryRow.map((sumCell, sIdx) => (
                              <td key={sIdx} className="py-3 px-4">{sumCell}</td>
                            ))}
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= CASE 4: CODE / OPENAPI SPEC VIEWER ======================= */}
          {isCode && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-8">
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    <span className="font-mono font-semibold">{document.codeSnippet?.filename || 'schema.json'}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
                      {document.codeSnippet?.language || 'JSON'}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(document.codeSnippet?.code || '')}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Spec'}</span>
                  </button>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs overflow-x-auto shadow-inner leading-relaxed">
                  <pre>
                    <code>{document.codeSnippet?.code || '// Code specification'}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* ======================= CASE 5: DEFAULT STRUCTURED DOCUMENT VIEWER ======================= */}
          {!isPdf && !isFigma && !isSheet && !isCode && (
            <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-xs text-slate-600 dark:text-slate-300">
              <div className="max-w-3xl mx-auto space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Executive Summary</h4>
                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 text-slate-700 dark:text-slate-300 leading-relaxed">
                    {document.previewContent?.executiveSummary || document.summary}
                  </div>
                </div>

                {document.previewContent?.sections && document.previewContent.sections.map((section, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">{section.heading}</h5>
                    <p className="leading-relaxed">{section.body}</p>
                    {section.bullets && (
                      <ul className="list-disc list-inside space-y-1 pl-1 text-slate-600 dark:text-slate-400">
                        {section.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 hidden sm:flex">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>TechSakha Client Vault · End-to-end Encrypted Deliverable</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {totalDocs > 1 && onSelectDocument && (
              <div className="flex items-center gap-1 mr-2 text-xs">
                <button
                  onClick={handlePrevDoc}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  onClick={handleNextDoc}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg cursor-pointer flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => onDownload(document)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File ({document.fileSize})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
