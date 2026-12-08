import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, Sun, Moon, FolderKanban, Sparkles } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenQuoteModal: (serviceId?: string) => void;
  onOpenClientPortal?: () => void;
  onOpenProducts?: (initialTab?: 'sheets' | 'meet') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  theme, 
  onToggleTheme, 
  onOpenQuoteModal,
  onOpenClientPortal,
  onOpenProducts
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Our Services', href: '#services' },
    { label: 'Our Products', href: '#products' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      {/* Utility Top Bar for Trust/Contact */}
      <div className="hidden lg:block border-b border-slate-100 dark:border-slate-900 bg-slate-50/95 dark:bg-slate-950/95 py-1.5 px-6 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+917599700022" className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium">+91 75997 00022 / +91 75997 00033</span>
            </a>
            <a href="mailto:info@techsakha.com" className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>info@techsakha.com</span>
            </a>
          </div>
          {/* <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            {onOpenClientPortal && (
              <>
                <button
                  type="button"
                  onClick={onOpenClientPortal}
                  className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                >
                  <FolderKanban className="w-3.5 h-3.5" />
                  <span>Client Portal &amp; Sprints</span>
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>Google Street View Trusted Agency</span>
            <span aria-hidden="true">·</span>
            <span>Award Winning IT Company (GECL 2021)</span>
          </div> */}
        </div>
      </div>

      {/* Main Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a 
          href="#" 
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-display flex items-baseline group"
        >
          TechSakha
          <span className="text-blue-600 dark:text-blue-500 text-3xl leading-none group-hover:scale-125 transition-transform inline-block ml-0.5">.</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-slate-900 dark:hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 dark:after:bg-blue-500 after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}

          {/* Our Products Menu Item
          {onOpenProducts && (
            <button
              type="button"
              onClick={() => onOpenProducts('sheets')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-emerald-600 dark:after:bg-emerald-500 after:transition-all after:duration-200 cursor-pointer flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Our Products</span>
            </button>
          )} */}
        </nav>

        {/* Zone 3: Actions + Theme Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* {onOpenClientPortal && (
            <button
              type="button"
              onClick={onOpenClientPortal}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800 cursor-pointer shadow-2xs"
            >
              <FolderKanban className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden md:inline">Client Portal</span>
              <span className="md:hidden">Portal</span>
            </button>
          )} */}

          {/* Light / Dark Mode Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600 transition-transform hover:-rotate-12" />
            )}
          </button>

          <button
            onClick={() => onOpenQuoteModal()}
            className="hidden sm:inline-flex items-center gap-2 px-4.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 active:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <span>Call Now</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-6 space-y-3 transition-colors">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            {onOpenProducts && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProducts('sheets');
                }}
                className="flex items-center justify-between w-full px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 rounded-lg transition-colors border border-emerald-200 dark:border-emerald-800"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span>Our Products: TechSheets &amp; TechMeet</span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold">SUITE</span>
              </button>
            )}

            {onOpenClientPortal && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenClientPortal();
                }}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800"
              >
                <FolderKanban className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Open Client Portal &amp; Sprints</span>
              </button>
            )}

            <div className="flex items-center justify-between px-3 py-2 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Theme: {theme === 'dark' ? 'Dark' : 'Light'} Mode
              </span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-1.5 rounded-md bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-sm"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
              </button>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors"
            >
              <span>Request Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400 px-2 pt-2">
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>+91 75997 00022</span>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>info@techsakha.com</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
