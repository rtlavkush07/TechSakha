import React from 'react';
import { FileText, FileCode, FileSpreadsheet, Layers, ShieldCheck, Check } from 'lucide-react';
import { ProjectDocument } from '../../types/clientPortal';

interface DocumentThumbnailProps {
  document: ProjectDocument;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const DocumentThumbnail: React.FC<DocumentThumbnailProps> = ({
  document,
  className = '',
  size = 'md'
}) => {
  const isPdf = document.fileType === 'pdf';
  const isFigma = document.fileType === 'figma';
  const isSheet = document.fileType === 'sheet';
  const isCode = document.fileType === 'code';

  const heightClass = size === 'sm' ? 'h-24' : size === 'lg' ? 'h-48' : 'h-36';

  return (
    <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center select-none group-hover:border-blue-500/50 transition-colors ${className}`}>
      {/* Background pattern */}
      <div className="absolute inset-0 subtle-grid opacity-40 pointer-events-none" />

      {/* PDF Document Mini Sheet */}
      {isPdf && (
        <div className="relative w-3/4 h-[88%] bg-white dark:bg-slate-900 rounded-md shadow-md border border-slate-200 dark:border-slate-700/80 p-2.5 flex flex-col justify-between overflow-hidden transform group-hover:scale-[1.02] transition-transform">
          {/* Header strip */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="text-[9px] font-bold text-slate-800 dark:text-slate-200 font-mono">PDF PREVIEW</span>
            </div>
            <span className="text-[8px] text-slate-400 font-mono">{document.fileSize}</span>
          </div>

          {/* Simulated text lines */}
          <div className="space-y-1.5 my-auto">
            <div className="h-1.5 bg-blue-600/30 dark:bg-blue-400/30 rounded w-3/4" />
            <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
            <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-4/6" />
            <div className="pt-1 flex items-center gap-1 text-[8px] text-slate-400">
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
              <span className="truncate">{document.previewContent?.referenceNumber || document.title}</span>
            </div>
          </div>

          {/* Footer watermark seal */}
          <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800 text-[8px] text-slate-400 font-mono">
            <span>TechSakha Vault</span>
            <span className="text-emerald-600 dark:text-emerald-400">Signed</span>
          </div>
        </div>
      )}

      {/* Figma / UI Mockup Mini Sheet */}
      {isFigma && (
        <div className="relative w-3/4 h-[88%] bg-white dark:bg-slate-900 rounded-md shadow-md border border-slate-200 dark:border-slate-700/80 p-2 flex flex-col justify-between overflow-hidden transform group-hover:scale-[1.02] transition-transform">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
            <div className="flex items-center gap-1">
              <Layers className="w-3 h-3 text-purple-500" />
              <span className="text-[9px] font-bold text-purple-600 dark:text-purple-400 font-mono">FIGMA TOKENS</span>
            </div>
            <span className="text-[8px] text-slate-400">v{document.version.split(' ')[0]}</span>
          </div>

          {/* Color palette chips preview */}
          <div className="grid grid-cols-4 gap-1 my-auto">
            {document.uiTokensPreview?.colorPalette ? (
              document.uiTokensPreview.colorPalette.slice(0, 4).map((c, idx) => (
                <div key={idx} className="h-4 rounded flex items-center justify-center text-[7px] text-white font-mono shadow-2xs" style={{ backgroundColor: c.hex }}>
                  {c.hex.slice(1, 4)}
                </div>
              ))
            ) : (
              <>
                <div className="h-4 rounded bg-blue-600" />
                <div className="h-4 rounded bg-slate-900 dark:bg-slate-700" />
                <div className="h-4 rounded bg-amber-500" />
                <div className="h-4 rounded bg-emerald-500" />
              </>
            )}
          </div>

          {/* Mini mobile screen wireframe */}
          <div className="h-5 bg-slate-50 dark:bg-slate-800/80 rounded border border-slate-200/60 dark:border-slate-700 flex items-center justify-between px-1.5 text-[8px] text-slate-500">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Driver UI</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
        </div>
      )}

      {/* Spreadsheet / Sheet Mini Preview */}
      {isSheet && (
        <div className="relative w-3/4 h-[88%] bg-white dark:bg-slate-900 rounded-md shadow-md border border-slate-200 dark:border-slate-700/80 p-2 flex flex-col justify-between overflow-hidden transform group-hover:scale-[1.02] transition-transform">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
            <div className="flex items-center gap-1">
              <FileSpreadsheet className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 font-mono">XLSX SHEET</span>
            </div>
            <span className="text-[8px] text-emerald-600 dark:text-emerald-400 font-semibold">Settled</span>
          </div>

          {/* Mini grid rows */}
          <div className="space-y-1 my-auto text-[8px]">
            <div className="grid grid-cols-3 gap-1 bg-emerald-50 dark:bg-emerald-950/40 p-1 rounded font-mono text-[7px] text-emerald-800 dark:text-emerald-300">
              <span>Item</span>
              <span>Phase</span>
              <span className="text-right">INR</span>
            </div>
            <div className="grid grid-cols-3 gap-1 px-1 text-slate-500 text-[7px]">
              <span>PWA Dev</span>
              <span>Phase 3</span>
              <span className="text-right font-medium text-slate-800 dark:text-slate-200">2.4L</span>
            </div>
            <div className="grid grid-cols-3 gap-1 px-1 text-slate-500 text-[7px]">
              <span>GPS API</span>
              <span>Phase 3</span>
              <span className="text-right font-medium text-slate-800 dark:text-slate-200">1.8L</span>
            </div>
          </div>

          <div className="text-[8px] text-right font-bold text-slate-800 dark:text-slate-200 font-mono border-t border-slate-100 dark:border-slate-800 pt-0.5">
            Total: ₹ 9,20,400
          </div>
        </div>
      )}

      {/* Code / API Specification Mini Sheet */}
      {isCode && (
        <div className="relative w-3/4 h-[88%] bg-slate-900 text-slate-200 rounded-md shadow-md border border-slate-800 p-2 flex flex-col justify-between overflow-hidden transform group-hover:scale-[1.02] transition-transform">
          <div className="flex items-center justify-between border-b border-slate-800 pb-1">
            <div className="flex items-center gap-1">
              <FileCode className="w-3 h-3 text-indigo-400" />
              <span className="text-[9px] font-bold text-indigo-400 font-mono">OPENAPI 3.1</span>
            </div>
            <span className="text-[8px] text-slate-400 font-mono">REST / JSON</span>
          </div>

          <div className="space-y-1 my-auto font-mono text-[8px] leading-tight text-slate-400">
            <div className="text-indigo-400">POST /telematics/ping</div>
            <div className="pl-1 text-slate-500">{'{ "vehicleId": "UP15" }'}</div>
            <div className="pl-1 text-emerald-400">→ 202 Accepted</div>
          </div>

          <div className="text-[7px] text-slate-500 font-mono border-t border-slate-800 pt-0.5 flex justify-between">
            <span>Node.js / Redis</span>
            <span>Auth: Bearer JWT</span>
          </div>
        </div>
      )}

      {/* Default Doc Mini Preview */}
      {!isPdf && !isFigma && !isSheet && !isCode && (
        <div className="relative w-3/4 h-[88%] bg-white dark:bg-slate-900 rounded-md shadow-md border border-slate-200 dark:border-slate-700/80 p-2.5 flex flex-col justify-between overflow-hidden transform group-hover:scale-[1.02] transition-transform">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
            <div className="flex items-center gap-1">
              <FileText className="w-3 h-3 text-blue-500" />
              <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 font-mono">DOCUMENT</span>
            </div>
            <span className="text-[8px] text-slate-400">{document.fileSize}</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="h-1.5 bg-blue-500/20 rounded w-4/5" />
            <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
          </div>

          <div className="text-[8px] text-slate-400 font-mono truncate border-t border-slate-100 dark:border-slate-800 pt-0.5">
            {document.title}
          </div>
        </div>
      )}

      {/* Hover pill indicator */}
      <div className="absolute inset-0 bg-blue-600/10 dark:bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
        <span className="px-2.5 py-1 rounded-md bg-slate-900/90 text-white text-[10px] font-semibold tracking-wide shadow-md flex items-center gap-1">
          <span>Quick Preview</span>
        </span>
      </div>
    </div>
  );
};
