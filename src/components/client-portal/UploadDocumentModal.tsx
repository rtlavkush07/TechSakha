import React, { useState } from 'react';
import { X, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import { ProjectDocument, DocumentCategory, FileType } from '../../types/clientPortal';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (newDoc: Omit<ProjectDocument, 'id' | 'updatedDate'>) => void;
}

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({
  isOpen,
  onClose,
  onUpload
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<DocumentCategory, 'All'>>('Architecture & Tech Specs');
  const [fileType, setFileType] = useState<FileType>('pdf');
  const [summary, setSummary] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('Client Stakeholder');
  const [selectedFileName, setSelectedFileName] = useState('');

  if (!isOpen) return null;

  const handleSimulatedFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
      if (file.name.endsWith('.pdf')) setFileType('pdf');
      else if (file.name.endsWith('.xlsx') || file.name.endsWith('.csv')) setFileType('sheet');
      else if (file.name.endsWith('.fig')) setFileType('figma');
      else if (file.name.endsWith('.json') || file.name.endsWith('.ts')) setFileType('code');
      else setFileType('doc');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    onUpload({
      title: title.trim(),
      category,
      fileType,
      fileSize: selectedFileName ? '1.4 MB' : '850 KB',
      version: 'v1.0 (Uploaded)',
      author: authorName.trim() || 'Client Team',
      authorRole: authorRole.trim() || 'Client Stakeholder',
      summary: summary.trim(),
      downloadUrl: '#download-user-asset',
      thumbnailType: fileType === 'figma' ? 'figma' : fileType === 'sheet' ? 'sheet' : fileType === 'code' ? 'code' : 'pdf',
      thumbnailBadge: `${fileType.toUpperCase()} Upload`,
      pdfPages: fileType === 'pdf' ? [
        {
          pageNumber: 1,
          title: title.trim(),
          subtitle: `Uploaded by ${authorName.trim() || 'Client Team'} (${authorRole.trim() || 'Client Stakeholder'})`,
          content: summary.trim(),
          keyPoints: [
            `Category: ${category}`,
            `Uploaded Date: ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
            'Status: Active in TechSakha Project Vault'
          ],
          footerNote: 'Page 1 of 1 · Client Uploaded Deliverable'
        }
      ] : undefined,
      sheetData: fileType === 'sheet' ? {
        tableName: `${title.trim().replace(/\s+/g, '_')}.xlsx`,
        headers: ['Ref ID', 'Field Name', 'Specification / Value', 'Status'],
        rows: [
          ['CLI-01', title.trim(), summary.trim(), 'Uploaded'],
          ['CLI-02', 'Target Environment', 'Staging & Production', 'Verified'],
          ['CLI-03', 'Author', authorName.trim() || 'Client Team', 'Active']
        ],
        summaryRow: ['TOTAL', 'Client Asset Validated', '', 'Ready']
      } : undefined,
      codeSnippet: fileType === 'code' ? {
        language: 'json',
        filename: `${title.trim().toLowerCase().replace(/\s+/g, '-')}.json`,
        code: `{\n  "title": "${title.trim()}",\n  "category": "${category}",\n  "uploadedBy": "${authorName.trim() || 'Client'}",\n  "notes": "${summary.trim()}"\n}`
      } : undefined,
      previewContent: {
        referenceNumber: `CLI-${Date.now().toString().slice(-6)}`,
        effectiveDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        signatories: [authorName.trim() || 'Client Project Lead'],
        executiveSummary: summary.trim(),
        sections: [
          {
            heading: '1. Shared Document Purpose',
            body: summary.trim()
          }
        ]
      }
    });

    // Reset
    setTitle('');
    setSummary('');
    setSelectedFileName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-xl my-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 bg-slate-50/70 dark:bg-slate-950/50">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Upload Shared Project Document
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Share specifications, brand assets, feedback sheets, or API credentials with TechSakha.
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

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          {/* File drag/drop area */}
          <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl p-6 text-center cursor-pointer transition-colors relative bg-slate-50/50 dark:bg-slate-950/30">
            <input
              type="file"
              onChange={handleSimulatedFileSelect}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <UploadCloud className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {selectedFileName ? (
                <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedFileName}</span>
              ) : (
                <span>Click to browse or drop document here</span>
              )}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Supports PDF, DOCX, XLSX, Figma tokens, OpenAPI JSON, up to 50MB
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<DocumentCategory, 'All'>)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="Architecture & Tech Specs">Architecture &amp; Tech Specs</option>
                <option value="Design & Prototypes">Design &amp; Prototypes</option>
                <option value="QA & Audits">QA &amp; Audits</option>
                <option value="API Docs & Credentials">API Docs &amp; Credentials</option>
                <option value="SOW & Contracts">SOW &amp; Contracts</option>
                <option value="Billing & Invoices">Billing &amp; Invoices</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                File Format
              </label>
              <select
                value={fileType}
                onChange={(e) => setFileType(e.target.value as FileType)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="pdf">PDF Document (.pdf)</option>
                <option value="doc">Word / Text Doc (.docx)</option>
                <option value="sheet">Spreadsheet (.xlsx, .csv)</option>
                <option value="figma">Figma (.fig, tokens)</option>
                <option value="code">Code / OpenAPI (.json, .ts)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Document Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Driver Manifest CSV Format Specifications"
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Vikram Singhania"
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Your Role
              </label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                placeholder="e.g. VP Operations"
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Brief Overview / Context for Engineers
            </label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Explain how this document should be referenced in the current sprint..."
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 resize-none leading-relaxed"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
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
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Upload Document</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
