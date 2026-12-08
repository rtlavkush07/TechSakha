import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileSpreadsheet, 
  Video, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  ExternalLink, 
  Sun, 
  Moon, 
  CheckCircle2,
  FolderKanban
} from 'lucide-react';
import { TechSheetsApp } from './TechSheetsApp';
import { TechMeetApp } from './TechMeetApp';

interface OurProductsSuiteProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onBackToWebsite: () => void;
  onOpenClientPortal: () => void;
  initialProduct?: 'sheets' | 'meet';
}

export const OurProductsSuite: React.FC<OurProductsSuiteProps> = ({
  theme,
  onToggleTheme,
  onBackToWebsite,
  onOpenClientPortal,
  initialProduct = 'sheets'
}) => {
  const [activeProduct, setActiveProduct] = useState<'sheets' | 'meet'>(initialProduct);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Products Suite Global Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Left Brand + Back navigation */}
          <div className="flex items-center gap-3 sm:gap-4">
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
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">
                Products Suite
              </span>
            </div>
          </div>

          {/* Center Product Switcher (Google Sheets vs Google Meet app tabs) */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveProduct('sheets')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeProduct === 'sheets'
                  ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs border border-emerald-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>TechSheets</span>
              <span className="hidden md:inline text-[10px] opacity-75 font-normal">(Google Sheets Style)</span>
            </button>

            <button
              onClick={() => setActiveProduct('meet')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeProduct === 'meet'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs border border-blue-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>TechMeet</span>
              <span className="hidden md:inline text-[10px] opacity-75 font-normal">(Google Meet Style)</span>
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenClientPortal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              <FolderKanban className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Client Portal</span>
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

      {/* Main Suite Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col space-y-4">
        {/* Editorial Subheader describing the app */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-0.5">
              <span>Proprietary Cloud Applications</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">Enterprise Suite</span>
              <span aria-hidden="true">·</span>
              <span>100% Self-Hosted &amp; Compliant</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display">
              {activeProduct === 'sheets' 
                ? 'TechSheets: Collaborative Cloud Spreadsheet & Formula Engine' 
                : 'TechMeet: Secure Real-Time HD Video & Telehealth Relay'}
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Live Interactive Workspace</span>
            </span>
          </div>
        </div>

        {/* Dynamic Workspace Container */}
        <div className="flex-1 min-h-[720px] rounded-2xl overflow-hidden">
          {activeProduct === 'sheets' ? (
            <TechSheetsApp />
          ) : (
            <TechMeetApp />
          )}
        </div>
      </main>

      {/* Products Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-6 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} TechSakha SaaS Applications (Menace TechSakha Services Pvt. Ltd.)</span>
            <span aria-hidden="true">·</span>
            <span>Vedmarg ERP · TechSheets · TechMeet</span>
          </div>

          <button
            onClick={onBackToWebsite}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Return to Agency Website →
          </button>
        </div>
      </footer>
    </div>
  );
};
