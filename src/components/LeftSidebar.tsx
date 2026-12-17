import { useState } from 'react';
import {
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  LayoutGrid,
  MessageCircle,
  Phone,
  Wrench,
  X,
} from 'lucide-react';
import { COMPLETED_JOBS, PARTS_FOR_SALE, SERVICES, SHOP_INFO } from '../data/siteData';
import type { PartsJobsSubTab } from './SideTabDrawer';

interface LeftSidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onOpenCatalog: (subTab: PartsJobsSubTab) => void;
  onSelectService: (serviceId: string) => void;
  onRequestQuote: () => void;
}

export function LeftSidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onOpenCatalog,
  onSelectService,
  onRequestQuote,
}: LeftSidebarProps) {
  const [partsJobsOpen, setPartsJobsOpen] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('parts-jobs');

  function handleNavigateAnchor(id: string, navKey: string) {
    setActiveNav(navKey);
    onCloseMobile();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const sidebarContent = (isMobileDrawer: boolean) => {
    const isMini = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col bg-white text-[#1F272B]">
        {/* Top Brand Mark (echoing the geometric hex emblem in the reference) */}
        <div
          className={`flex items-center border-b border-[#E7EFF1] px-4 py-4 ${
            isMini ? 'justify-center' : 'justify-between'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavigateAnchor('top', 'home');
            }}
            className="group flex items-center gap-3 overflow-hidden"
            title={SHOP_INFO.businessName}
          >
            {/* Geometric Hex Emblem */}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#111517] text-[#00C8C8]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
                <path d="M14.5 9.2a3.6 3.6 0 1 0 0 5.6" />
              </svg>
            </span>

            {!isMini && (
              <div className="min-w-0 leading-tight">
                <span className="font-display-auto block truncate text-[12px] tracking-[0.04em] text-[#111517]">
                  {SHOP_INFO.shortBrand}
                </span>
                <span className="mt-0.5 block truncate text-[10px] font-semibold tracking-[0.12em] text-[#48545A] uppercase">
                  CRDI Calibration
                </span>
              </div>
            )}
          </a>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation sidebar"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D6E2E5] text-[#111517] hover:border-[#007A7A] hover:text-[#007A7A]"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !isMini && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center text-[#5B686E] transition-colors hover:bg-[#EFF4F5] hover:text-[#111517]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Expand button when collapsed on desktop */}
        {isMini && (
          <div className="flex justify-center border-b border-[#E7EFF1] py-2">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#5B686E] transition-colors hover:bg-[#EFF4F5] hover:text-[#111517]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Primary Vertical Navigation */}
        <nav
          aria-label="Sidebar navigation"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          <ul className="space-y-1.5">
            {/* Home / Overview */}
            <li>
              <button
                type="button"
                onClick={() => handleNavigateAnchor('top', 'home')}
                title="Overview"
                className={`flex w-full cursor-pointer items-center gap-3.5 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isMini ? 'justify-center' : ''
                } ${
                  activeNav === 'home'
                    ? 'bg-[#EFF4F5] font-semibold text-[#007A7A]'
                    : 'text-[#374247] hover:bg-[#F5F8F9] hover:text-[#111517]'
                }`}
              >
                <LayoutGrid className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                {!isMini && <span>Overview</span>}
              </button>
            </li>

            {/* Parts & Jobs (Expandable — First Featured Group) */}
            <li>
              <button
                type="button"
                onClick={() => {
                  setActiveNav('parts-jobs');
                  if (isMini) {
                    onOpenCatalog('jobs');
                  } else {
                    setPartsJobsOpen((prev) => !prev);
                  }
                }}
                aria-expanded={!isMini && partsJobsOpen}
                title="Parts & Jobs"
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isMini ? 'justify-center' : ''
                } ${
                  activeNav === 'parts-jobs'
                    ? 'bg-[#EFF4F5] font-semibold text-[#007A7A]'
                    : 'text-[#374247] hover:bg-[#F5F8F9] hover:text-[#111517]'
                }`}
              >
                <span className="flex items-center gap-3.5">
                  <Layers className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  {!isMini && <span>Parts &amp; Jobs</span>}
                </span>
                {!isMini && (
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      partsJobsOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {!isMini && partsJobsOpen && (
                <ul className="mt-1 ml-7 space-y-1 border-l border-[#DCE7EA] pl-3">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav('parts-jobs');
                        onCloseMobile();
                        onOpenCatalog('jobs');
                      }}
                      className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-[13px] font-medium text-[#48545A] transition-colors hover:text-[#007A7A]"
                    >
                      <span>Completed Jobs</span>
                      <span className="font-mono text-[11px] text-[#007A7A]">
                        {COMPLETED_JOBS.length}
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav('parts-jobs');
                        onCloseMobile();
                        onOpenCatalog('parts');
                      }}
                      className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-[13px] font-medium text-[#48545A] transition-colors hover:text-[#007A7A]"
                    >
                      <span>Parts For Sale</span>
                      <span className="font-mono text-[11px] text-[#48545A]">
                        {PARTS_FOR_SALE.length}
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigateAnchor('showcase', 'parts-jobs')}
                      className="block w-full cursor-pointer py-2 text-left text-[13px] font-medium text-[#48545A] transition-colors hover:text-[#007A7A]"
                    >
                      Featured Work
                    </button>
                  </li>
                </ul>
              )}
            </li>

            {/* Services (Expandable) */}
            <li>
              <button
                type="button"
                onClick={() => {
                  setActiveNav('services');
                  if (isMini) {
                    handleNavigateAnchor('services', 'services');
                  } else {
                    setServicesOpen((prev) => !prev);
                  }
                }}
                aria-expanded={!isMini && servicesOpen}
                title="Services"
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isMini ? 'justify-center' : ''
                } ${
                  activeNav === 'services'
                    ? 'bg-[#EFF4F5] font-semibold text-[#007A7A]'
                    : 'text-[#374247] hover:bg-[#F5F8F9] hover:text-[#111517]'
                }`}
              >
                <span className="flex items-center gap-3.5">
                  <Wrench className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  {!isMini && <span>Services</span>}
                </span>
                {!isMini && (
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {!isMini && servicesOpen && (
                <ul className="mt-1 ml-7 space-y-1 border-l border-[#DCE7EA] pl-3">
                  {SERVICES.map((svc) => (
                    <li key={svc.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveNav('services');
                          onCloseMobile();
                          onSelectService(svc.id);
                        }}
                        className="block w-full cursor-pointer py-1.5 text-left text-[13px] leading-snug font-medium text-[#48545A] transition-colors hover:text-[#007A7A]"
                      >
                        {svc.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* About Shop */}
            <li>
              <button
                type="button"
                onClick={() => handleNavigateAnchor('about', 'about')}
                title="About Shop"
                className={`flex w-full cursor-pointer items-center gap-3.5 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isMini ? 'justify-center' : ''
                } ${
                  activeNav === 'about'
                    ? 'bg-[#EFF4F5] font-semibold text-[#007A7A]'
                    : 'text-[#374247] hover:bg-[#F5F8F9] hover:text-[#111517]'
                }`}
              >
                <Info className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                {!isMini && <span>About Shop</span>}
              </button>
            </li>

            {/* Book a Service */}
            <li>
              <button
                type="button"
                onClick={() => {
                  setActiveNav('booking');
                  onCloseMobile();
                  onRequestQuote();
                }}
                title="Book a Service"
                className={`flex w-full cursor-pointer items-center gap-3.5 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isMini ? 'justify-center' : ''
                } ${
                  activeNav === 'booking'
                    ? 'bg-[#EFF4F5] font-semibold text-[#007A7A]'
                    : 'text-[#374247] hover:bg-[#F5F8F9] hover:text-[#111517]'
                }`}
              >
                <CalendarCheck className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                {!isMini && <span>Book a Service</span>}
              </button>
            </li>
          </ul>
        </nav>

        {/* Bottom Direct Contact Strip */}
        <div className="border-t border-[#E7EFF1] p-3">
          {isMini ? (
            <div className="flex flex-col items-center gap-2">
              <a
                href={SHOP_INFO.phoneHref}
                title={`Call ${SHOP_INFO.phoneDisplay}`}
                aria-label={`Call ${SHOP_INFO.phoneDisplay}`}
                className="flex h-9 w-9 items-center justify-center border border-[#D6E2E5] text-[#007A7A] hover:border-[#007A7A] hover:bg-[#EFF4F5]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={SHOP_INFO.messengerUrl}
                target="_blank"
                rel="noreferrer"
                title={`Message ${SHOP_INFO.messengerName}`}
                aria-label={`Message ${SHOP_INFO.messengerName} on Messenger`}
                className="flex h-9 w-9 items-center justify-center bg-[#00C8C8] text-[#0B1214] hover:bg-[#00AEAE]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <div className="space-y-2">
              <a
                href={SHOP_INFO.phoneHref}
                className="tabular-spec flex items-center gap-2.5 border border-[#D6E2E5] bg-[#F8FAFB] px-3 py-2 text-xs font-bold text-[#111517] transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#007A7A]" />
                <span>{SHOP_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SHOP_INFO.messengerUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#00C8C8] px-3 py-2.5 text-xs font-bold tracking-[0.06em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Message on Messenger</span>
              </a>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Fixed Left Sidebar (Desktop lg+) */}
      <aside
        aria-label="Main sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 hidden border-r border-[#D6E2E5] bg-white transition-[width] duration-200 lg:block ${
          collapsed ? 'w-[72px]' : 'w-[250px]'
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Slide-Over Left Sidebar Drawer (Mobile & Tablet < lg) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0B1012]/60 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 h-full w-[272px] max-w-[85vw] border-r border-[#D6E2E5] bg-white shadow-[12px_0_32px_-8px_rgba(11,18,20,0.35)]">
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
