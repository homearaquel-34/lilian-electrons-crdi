import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/siteData';

interface MobileActionBarProps {
  onRequestQuote: () => void;
}

export function MobileActionBar({ onRequestQuote }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick mobile contact actions"
      className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-3 border-t border-[#2A3033] bg-[#161616] text-white shadow-[0_-8px_24px_-8px_rgba(11,18,20,0.45)] md:hidden"
    >
      <a
        href={SHOP_INFO.phoneHref}
        className="flex flex-col items-center justify-center gap-1 border-r border-[#2A3033] py-2.5 text-[11px] font-bold tracking-[0.06em] text-[#E6EEF0] uppercase transition-colors active:bg-[#23292C]"
      >
        <Phone className="h-4 w-4 text-[#00C8C8]" strokeWidth={2.2} />
        <span>Call</span>
      </a>

      <a
        href={SHOP_INFO.messengerUrl}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-r border-[#2A3033] py-2.5 text-[11px] font-bold tracking-[0.06em] text-[#E6EEF0] uppercase transition-colors active:bg-[#23292C]"
      >
        <MessageCircle className="h-4 w-4 text-[#00C8C8]" strokeWidth={2.2} />
        <span>Messenger</span>
      </a>

      <button
        type="button"
        onClick={onRequestQuote}
        className="flex cursor-pointer flex-col items-center justify-center gap-1 bg-[#00C8C8] py-2.5 text-[11px] font-bold tracking-[0.06em] text-[#0B1214] uppercase transition-colors active:bg-[#00AEAE]"
      >
        <CalendarCheck className="h-4 w-4" strokeWidth={2.3} />
        <span>Book Now</span>
      </button>
    </nav>
  );
}
