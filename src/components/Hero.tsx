import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { HERO_MEDIA, SHOP_INFO } from '../data/siteData';
import { PhotoFrame } from './PhotoFrame';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D6E2E5] bg-[#EFF4F5]"
    >
      {/* Oversized architectural background watermark (echoing Dribbble reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-0 left-0 select-none overflow-hidden text-center"
      >
        <span className="font-display-auto block text-[clamp(5.5rem,17vw,14rem)] leading-none text-white/75">
          CRDI
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-8 lg:px-8 lg:pt-14 lg:pb-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Thesis Column */}
          <div className="lg:col-span-6 lg:pt-4">
            <h1 className="font-display-auto text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.2] text-[#111517]">
              {SHOP_INFO.heroHeadline}
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#48545A] sm:text-lg">
              {SHOP_INFO.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex cursor-pointer items-center gap-2.5 bg-[#00C8C8] px-7 py-3.5 text-sm font-bold tracking-[0.06em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </button>

              <a
                href={SHOP_INFO.phoneHref}
                className="tabular-spec inline-flex items-center gap-2 border border-[#111517] bg-white px-6 py-3.5 text-sm font-bold tracking-[0.04em] text-[#111517] transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                <span>Call {SHOP_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Direct Messenger link */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#48545A]">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4 text-[#007A7A]" strokeWidth={2} />
                <span>Facebook Messenger:</span>
                <a
                  href={SHOP_INFO.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#007A7A] underline decoration-[#00C8C8] decoration-2 hover:text-[#111517]"
                >
                  {SHOP_INFO.messengerName}
                </a>
              </span>
              <span className="border border-[#C6D5D9] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#111517]">
                Shop &amp; Home-Service Available
              </span>
            </div>
          </div>

          {/* Right Media Composition (Main Hero Frame + Vertical Caption + Detail Frame) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="sm:col-span-8">
              <PhotoFrame
                image={HERO_MEDIA.main.image}
                alt="Lilian Electron's CRDI Calibration Services workshop and diesel vehicle"
                label={HERO_MEDIA.main.label}
                hint={HERO_MEDIA.main.hint}
                recommendedFile={HERO_MEDIA.main.recommendedFile}
                aspectClass="aspect-[4/3] sm:aspect-[16/13]"
                theme="light"
                className="shadow-[0_18px_36px_-22px_rgba(17,21,23,0.3)]"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 sm:col-span-4">
              <div className="hidden items-start gap-2.5 sm:flex">
                <span aria-hidden="true" className="mt-1 h-12 w-[2px] shrink-0 bg-[#00C8C8]" />
                <p className="text-xs font-semibold leading-snug tracking-[0.06em] text-[#48545A] uppercase">
                  Electronic &amp; mechanical diesel calibration
                </p>
              </div>

              <PhotoFrame
                image={HERO_MEDIA.side.image}
                alt="Common Rail diesel injector testing detail"
                label={HERO_MEDIA.side.label}
                recommendedFile={HERO_MEDIA.side.recommendedFile}
                aspectClass="aspect-[16/9] sm:aspect-[3/4]"
                theme="dark"
              />
            </div>
          </div>
        </div>

        {/* Bottom Metadata Strip (matching Dribbble reference hero footer) */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#D1DFE3] pt-5 text-sm md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-[#111517] uppercase transition-colors hover:text-[#007A7A]"
            >
              <ArrowDown className="h-4 w-4 text-[#007A7A]" />
              <span>Scroll</span>
            </a>

            <span className="tabular-spec font-semibold text-[#111517]">
              {SHOP_INFO.phoneDisplay}
            </span>

            <span className="text-[#48545A]">
              Messenger: <strong className="font-semibold text-[#111517]">{SHOP_INFO.messengerName}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[#007A7A]">
            <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span className="text-[#48545A] uppercase">Servicing:</span>
            <span>{SHOP_INFO.serviceAreas.join(' · ')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
