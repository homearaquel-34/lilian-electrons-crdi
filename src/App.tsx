import { useState } from 'react';
import { LeftSidebar } from './components/LeftSidebar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import {
  SideTabDrawer,
  type PartsJobsSubTab,
} from './components/SideTabDrawer';
import { SERVICES, type PartItem } from './data/siteData';

export function App() {
  const [preselectedService, setPreselectedService] = useState(SERVICES[0].title);
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSubTab, setDrawerSubTab] = useState<PartsJobsSubTab>('jobs');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  function scrollToBooking() {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleOpenDrawer(subTab: PartsJobsSubTab = 'jobs') {
    setDrawerSubTab(subTab);
    setDrawerOpen(true);
  }

  function handleRequestQuote() {
    setDrawerOpen(false);
    scrollToBooking();
  }

  function handleSelectService(serviceTitle: string) {
    setPreselectedService(serviceTitle);
    scrollToBooking();
  }

  function handleScrollToService(serviceId: string) {
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleInquirePart(part: PartItem) {
    setDrawerOpen(false);
    setPreselectedService('Quality Diesel Parts Buy & Sell');
    setPrefilledNotes(
      `Inquiring about part: ${part.name} (${part.code}) — ${part.compatibility}. Is this currently available and how much?`
    );
    window.setTimeout(scrollToBooking, 60);
  }

  function handleSellPartInquiry() {
    setDrawerOpen(false);
    setPreselectedService('Quality Diesel Parts Buy & Sell');
    setPrefilledNotes(
      'I have surplus/usable diesel parts I would like to offer for sale. Please let me know how to send photos.'
    );
    window.setTimeout(scrollToBooking, 60);
  }

  return (
    <div className="min-h-screen bg-[#EFF4F5] text-[#111517]">
      <LeftSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onOpenCatalog={handleOpenDrawer}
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
        <main>
          <Hero onRequestQuote={handleRequestQuote} />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <ShowcaseSection onOpenDrawer={handleOpenDrawer} />
          <BookingSection
            preselectedService={preselectedService}
            prefilledNotes={prefilledNotes}
          />
        </main>
        <Footer
          onRequestQuote={handleRequestQuote}
          onOpenPartsAndJobs={() => handleOpenDrawer('jobs')}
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
