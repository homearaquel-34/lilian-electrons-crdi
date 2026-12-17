import { MapPin, Menu, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/siteData';

interface NavbarProps {
  onRequestQuote: () => void;
  onOpenMobileSidebar: () => void;
}

export function Navbar({ onRequestQuote, onOpenMobileSidebar }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#D6E2E5] bg-[#EFF4F5]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        {/* Mobile/Tablet Sidebar Trigger + Brand */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation sidebar"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#C6D5D9] bg-white text-[#111517] transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a href="#top" className="inline-flex flex-col leading-none">
            <span className="font-display-auto text-xs tracking-[0.04em] text-[#111517] sm:text-sm">
              {SHOP_INFO.shortBrand}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#48545A] uppercase">
              {SHOP_INFO.subBrand}
            </span>
          </a>
        </div>

        {/* Desktop Location Badge (Left Side) */}
        <div className="hidden items-center gap-2 text-xs font-semibold text-[#48545A] lg:flex">
          <MapPin className="h-4 w-4 text-[#007A7A]" strokeWidth={2} />
          <span>{SHOP_INFO.locationSummary}</span>
          <span aria-hidden="true" className="text-[#B3C4C9]">·</span>
          <span className="text-[#111517]">In-Shop &amp; Home-Service Available</span>
        </div>

        {/* Right Quick Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={SHOP_INFO.phoneHref}
            className="tabular-spec hidden items-center gap-1.5 text-sm font-semibold text-[#007A7A] transition-colors hover:text-[#111517] sm:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            <span>{SHOP_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onRequestQuote}
            className="cursor-pointer border border-[#111517] bg-transparent px-3.5 py-2 text-xs font-bold tracking-[0.08em] text-[#111517] uppercase transition-colors hover:border-[#00C8C8] hover:bg-[#00C8C8] hover:text-[#0B1214] sm:px-4"
          >
            Request a Quote
          </button>
        </div>
      </div>
    </header>
  );
}
