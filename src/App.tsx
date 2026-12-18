import { useEffect, useState } from 'react';
import { LeftSidebar, type AppView } from './components/LeftSidebar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { PartsShopPage } from './components/PartsShopPage';
import { CompletedJobsPage } from './components/CompletedJobsPage';
import { SymptomCheckerSection } from './components/SymptomCheckerSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { MobileActionBar } from './components/MobileActionBar';
import { SERVICES, type PartItem } from './data/siteData';
import {
  loadPartsInventory,
  readLocalParts,
  writeLocalParts,
  type SyncMode,
} from './utils/partsStore';

function getViewFromHash(): AppView {
  if (window.location.hash.startsWith('#/shop')) return 'shop';
  if (window.location.hash.startsWith('#/jobs')) return 'jobs';
  return 'home';
}

function hasOwnerParam(): boolean {
  return window.location.hash.includes('owner=1');
}

export function App() {
  const [currentView, setCurrentView] = useState<AppView>(getViewFromHash);
  const [ownerEntryRequested, setOwnerEntryRequested] = useState<boolean>(hasOwnerParam);
  const [parts, setParts] = useState<PartItem[]>(() => readLocalParts());
  const [syncMode, setSyncMode] = useState<SyncMode>('local');
  const [syncLoading, setSyncLoading] = useState(false);

  const [preselectedService, setPreselectedService] = useState(SERVICES[0].title);
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Sync URL hash <-> currentView so #/shop, #/shop?owner=1, and #/jobs are bookmarkable
  useEffect(() => {
    function handleHashChange() {
      const next = getViewFromHash();
      setCurrentView(next);
      setOwnerEntryRequested(hasOwnerParam());
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load live inventory from Google Sheets (if configured) or local cache
  useEffect(() => {
    let active = true;
    setSyncLoading(true);
    loadPartsInventory().then((res) => {
      if (!active) return;
      setParts(res.parts);
      setSyncMode(res.mode);
      setSyncLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  function handlePartsChange(updated: PartItem[]) {
    setParts(updated);
    writeLocalParts(updated);
  }

  function navigateToHome(anchorId?: string) {
    if (
      window.location.hash.startsWith('#/shop') ||
      window.location.hash.startsWith('#/jobs')
    ) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setOwnerEntryRequested(false);
    setCurrentView('home');
    window.setTimeout(() => {
      if (anchorId && anchorId !== 'top') {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  }

  function openPartsShop() {
    setOwnerEntryRequested(false);
    setCurrentView('shop');
    if (window.location.hash !== '#/shop') {
      window.history.pushState(null, '', '#/shop');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openCompletedJobs() {
    setCurrentView('jobs');
    if (window.location.hash !== '#/jobs') {
      window.history.pushState(null, '', '#/jobs');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRequestQuote() {
    navigateToHome('booking');
  }

  function handleSelectService(serviceTitle: string) {
    setPreselectedService(serviceTitle);
    navigateToHome('booking');
  }

  function handleScrollToService(serviceId: string) {
    navigateToHome(`service-${serviceId}`);
  }

  function handleSelectDiagnosis(serviceTitle: string, symptomNote: string) {
    setPreselectedService(serviceTitle);
    setPrefilledNotes(symptomNote);
    navigateToHome('booking');
  }

  function handleSellPartInquiry() {
    setPreselectedService('Quality Diesel Parts Buy & Sell');
    setPrefilledNotes(
      'I have surplus/usable diesel parts I would like to offer for sale. Please let me know how to send photos.'
    );
    navigateToHome('booking');
  }

  return (
    <div className="min-h-screen bg-[#EFF4F5] text-[#111517]">
      <LeftSidebar
        currentView={currentView}
        partsCount={parts.length}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onNavigateHome={navigateToHome}
        onOpenPartsShop={openPartsShop}
        onOpenCompletedJobs={openCompletedJobs}
        onSelectService={handleScrollToService}
        onRequestQuote={handleRequestQuote}
      />

      <div
        className={`transition-[padding] duration-200 ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[250px]'
        }`}
      >
        <Navbar
          onRequestQuote={handleRequestQuote}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        {currentView === 'shop' ? (
          <main>
            <PartsShopPage
              parts={parts}
              syncMode={syncMode}
              syncLoading={syncLoading}
              showOwnerEntry={ownerEntryRequested}
              onPartsChange={handlePartsChange}
              onBackHome={() => navigateToHome('top')}
              onSellPartInquiry={handleSellPartInquiry}
            />
          </main>
        ) : currentView === 'jobs' ? (
          <main>
            <CompletedJobsPage
              onBackHome={() => navigateToHome('top')}
              onRequestQuote={handleRequestQuote}
            />
          </main>
        ) : (
          <main>
            <Hero onRequestQuote={handleRequestQuote} />
            <AboutSection />
            <SymptomCheckerSection onSelectDiagnosis={handleSelectDiagnosis} />
            <ServicesSection onSelectService={handleSelectService} />
            <ShowcaseSection
              partsCount={parts.length}
              onOpenCompletedJobs={openCompletedJobs}
              onOpenPartsShop={openPartsShop}
            />
            <ProcessFaqSection />
            <BookingSection
              preselectedService={preselectedService}
              prefilledNotes={prefilledNotes}
            />
          </main>
        )}

        <Footer
          onRequestQuote={handleRequestQuote}
          onOpenPartsShop={openPartsShop}
          onOpenCompletedJobs={openCompletedJobs}
        />
      </div>

      <MobileActionBar onRequestQuote={handleRequestQuote} />
    </div>
  );
}

export default App;
