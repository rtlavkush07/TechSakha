import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceModules } from './components/ServiceModules';
import { ProjectCalculator } from './components/ProjectCalculator';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { TechStack } from './components/TechStack';
import { TrustAndAwards } from './components/TrustAndAwards';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { ChatWithExpert } from './components/ChatWithExpert';
import { ClientPortal } from './components/client-portal/ClientPortal';
import { OurProductsSuite } from './components/products/OurProductsSuite';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('techsakha-theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    return 'dark';
  });

  const [currentView, setCurrentView] = useState<'website' | 'client-portal' | 'products'>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash === '#client-portal') return 'client-portal';
      if (window.location.hash.startsWith('#products')) return 'products';
    }
    return 'website';
  });

  const [activeProductTab, setActiveProductTab] = useState<'sheets' | 'meet'>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#products-meet') {
      return 'meet';
    }
    return 'sheets';
  });

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<{
    module?: string;
    budget?: string;
    timeline?: string;
    summary?: string;
  }>({});

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#products')) {
        setCurrentView('products');
        if (window.location.hash === '#products-meet') {
          setActiveProductTab('meet');
        } else {
          setActiveProductTab('sheets');
        }
      } else if (window.location.hash === '#client-portal') {
        setCurrentView('client-portal');
      } else if (currentView !== 'website') {
        setCurrentView('website');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentView]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('techsakha-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenClientPortal = () => {
    setCurrentView('client-portal');
    window.location.hash = '#client-portal';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProducts = (initialTab: 'sheets' | 'meet' = 'sheets') => {
    setActiveProductTab(initialTab);
    setCurrentView('products');
    window.location.hash = initialTab === 'meet' ? '#products-meet' : '#products-sheets';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToWebsite = () => {
    setCurrentView('website');
    if (window.location.hash === '#client-portal' || window.location.hash.startsWith('#products')) {
      history.pushState("", document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteModal = (serviceName?: string) => {
    setModalPrefill({
      module: serviceName,
      budget: '',
      timeline: '',
      summary: ''
    });
    setIsQuoteModalOpen(true);
  };

  const handleApplyEstimateToQuote = (details: {
    serviceName: string;
    budgetRange: string;
    timeline: string;
    summary: string;
  }) => {
    setModalPrefill({
      module: details.serviceName,
      budget: details.budgetRange,
      timeline: details.timeline,
      summary: details.summary
    });
    setIsQuoteModalOpen(true);
  };

  const handleInquireWithProject = (projectTitle: string) => {
    setModalPrefill({
      module: 'Custom Enterprise Engineering',
      summary: `Interested in architecture similar to case study: ${projectTitle}`,
      budget: '',
      timeline: ''
    });
    setIsQuoteModalOpen(true);
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToEstimator = () => {
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
  };

  // If in Our Products view (TechSheets & TechMeet)
  if (currentView === 'products') {
    return (
      <OurProductsSuite
        theme={theme}
        onToggleTheme={toggleTheme}
        onBackToWebsite={handleBackToWebsite}
        onOpenClientPortal={handleOpenClientPortal}
        initialProduct={activeProductTab}
      />
    );
  }

  // If in Client Portal view, render the dedicated client dashboard
  if (currentView === 'client-portal') {
    return (
      <ClientPortal
        theme={theme}
        onToggleTheme={toggleTheme}
        onBackToWebsite={handleBackToWebsite}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors duration-200">
      {/* Top Bar following 3-Zone Contract with Theme Switcher, Portal & Products */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenClientPortal={handleOpenClientPortal}
        onOpenProducts={handleOpenProducts}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreModules={scrollToServices}
          onOpenEstimator={scrollToEstimator}
          onOpenQuoteModal={() => handleOpenQuoteModal()}
          onOpenClientPortal={handleOpenClientPortal}
        />

        {/* Modular Capabilities / Service Modules */}
        <ServiceModules onSelectModuleForQuote={handleOpenQuoteModal} />

        {/* Interactive Scope & Pricing Estimator */}
        <ProjectCalculator onApplyEstimateToQuote={handleApplyEstimateToQuote} />

        {/* Verified Portfolio & Case Studies */}
        <PortfolioShowcase onOpenInquiryWithProject={handleInquireWithProject} />

        {/* Technology Matrix */}
        <TechStack />

        {/* Industry Awards, Certifications & Testimonials */}
        <TrustAndAwards />

        {/* Startup Story & Roots */}
        <AboutSection />

        {/* Direct Contact & Lead Capture */}
        <ContactSection
          prefilledModule={modalPrefill.module}
          prefilledBudget={modalPrefill.budget}
          prefilledTimeline={modalPrefill.timeline}
        />
      </main>

      {/* Quiet Footer */}
      <Footer 
        onOpenQuoteModal={handleOpenQuoteModal} 
        onOpenClientPortal={handleOpenClientPortal}
        onOpenProducts={handleOpenProducts}
      />

      {/* Interactive Project Scoping & Quote Modal */}
      <InquiryModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        prefilledModule={modalPrefill.module}
        prefilledBudget={modalPrefill.budget}
        prefilledTimeline={modalPrefill.timeline}
        prefilledSummary={modalPrefill.summary}
      />

      {/* Floating Chat with Expert Conversational Widget */}
      <ChatWithExpert onOpenQuoteModal={handleOpenQuoteModal} />
    </div>
  );
}
