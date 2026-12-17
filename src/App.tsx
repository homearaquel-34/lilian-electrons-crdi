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
import {
  SideTabDrawer,
  type PartsJobsSubTab,
} from './components/SideTabDrawer';
import { SERVICES, type PartItem } from './data/siteData';
import {
  loadPartsInventory,
  readLocalParts,
  writeLocalParts,
  type SyncMode,
} from './utils/partsStore';

function getInitialView(): AppView {
  return window.location.hash === '#/shop' ? 'shop' : 'home';
}

export function App() {
  const [currentView, setCurrentView] = useState<AppView>(getInitialView);
  const [parts, setParts] = useState<PartItem[]>(() => readLocalParts());
  const [syncMode, setSyncMode] = useState<SyncMode>('local');
  const [syncLoading, setSyncLoading] = useState(false);

  const [preselectedService, setPreselectedService] = useState(SERVICES[0].title);
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSubTab, setDrawerSubTab] = useState<PartsJobsSubTab>('jobs');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Sync URL hash <-> currentView so #/shop is bookmarkable & shareable
  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === '#/shop') {
        setCurrentView('shop');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (currentView === 'shop') {
        setCurrentView('home');
      }
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentView]);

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
    setDrawerOpen(false);
    if (window.location.hash === '#/shop') {
      window.history.pushState(null, '', window.location.pathname);
    }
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
    setDrawerOpen(false);
    setCurrentView('shop');
    if (window.location.hash !== '#/shop') {
      window.history.pushState(null, '', '#/shop');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenDrawer(subTab: PartsJobsSubTab = 'jobs') {
    setDrawerSubTab(subTab);
    setDrawerOpen(true);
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

  function handleInquirePart(part: PartItem) {
    setDrawerOpen(false);
    setPreselectedService('Quality Diesel Parts Buy & Sell');
    setPrefilledNotes(
      `Inquiring about part: ${part.name} (${part.code}) — ${part.compatibility}. Is this currently available and how much?`
    );
    navigateToHome('booking');
  }

  function handleSellPartInquiry() {
    setDrawerOpen(false);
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
        onOpenCompletedJobs={() => handleOpenDrawer('jobs')}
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
              onPartsChange={handlePartsChange}
              onBackHome={() => navigateToHome('top')}
              onSellPartInquiry={handleSellPartInquiry}
            />
          </main>
        ) : (
          <main>
            <Hero onRequestQuote={handleRequestQuote} />
            <AboutSection />
            <ServicesSection onSelectService={handleSelectService} />
            <ShowcaseSection
              partsCount={parts.length}
              onOpenCompletedJobs={() => handleOpenDrawer('jobs')}
              onOpenPartsShop={openPartsShop}
            />
            <BookingSection
              preselectedService={preselectedService}
              prefilledNotes={prefilledNotes}
            />
          </main>
        )}

        <Footer
          onRequestQuote={handleRequestQuote}
          onOpenPartsShop={openPartsShop}
          onOpenCompletedJobs={() => handleOpenDrawer('jobs')}
        />
      </div>

      <SideTabDrawer
        isOpen={drawerOpen}
        activeSubTab={drawerSubTab}
        onClose={() => setDrawerOpen(false)}
        onSubTabChange={setDrawerSubTab}
        onInquirePart={handleInquirePart}
        onSellPartInquiry={handleSellPartInquiry}
      />
    </div>
  );
}

export default App;
