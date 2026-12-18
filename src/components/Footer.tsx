import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SERVICES, SHOP_INFO } from '../data/siteData';

interface FooterProps {
  onRequestQuote: () => void;
  onOpenPartsShop: () => void;
  onOpenCompletedJobs: () => void;
}

export function Footer({
  onRequestQuote,
  onOpenPartsShop,
  onOpenCompletedJobs,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0E0E] text-[#F4F7F8]">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 md:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left CTA Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display-auto text-xl leading-[1.3] text-white sm:text-2xl">
              READY TO CARE FOR YOUR DIESEL ENGINE?
            </h2>

            <button
              type="button"
              onClick={onRequestQuote}
              className="mt-6 inline-flex cursor-pointer items-center gap-2.5 bg-[#00C8C8] px-6 py-3.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
            </button>

            <div className="mt-8">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#A6B4B8] uppercase">
                Talk Directly With Our Shop
              </p>
              <a
                href={SHOP_INFO.phoneHref}
                className="font-display-auto tabular-spec mt-2 inline-flex items-center gap-2.5 text-xl text-[#00C8C8] transition-colors hover:text-white"
              >
                <Phone className="h-5 w-5" />
                <span>{SHOP_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Center Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.1em] text-[#A6B4B8] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8E2E5]">
              <li>
                <a href="#top" className="transition-colors hover:text-[#00C8C8]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#00C8C8]">
                  About the Shop
                </a>
              </li>
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a href={`#service-${svc.id}`} className="transition-colors hover:text-[#00C8C8]">
                    {svc.title}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenPartsShop}
                  className="cursor-pointer text-left transition-colors hover:text-[#00C8C8]"
                >
                  Diesel Parts Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCompletedJobs}
                  className="cursor-pointer text-left transition-colors hover:text-[#00C8C8]"
                >
                  Completed Jobs Gallery
                </button>
              </li>
              <li>
                <a href="#booking" className="transition-colors hover:text-[#00C8C8]">
                  Book a Service
                </a>
              </li>
            </ul>
          </div>

          {/* Right Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.1em] text-[#A6B4B8] uppercase">
              Contact Us
            </h3>

            <ul className="mt-4 space-y-4 text-sm text-[#D8E2E5]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8C8]" />
                <div>
                  <p className="font-semibold text-white">{SHOP_INFO.locationSummary}</p>
                  <p className="mt-0.5 text-[#A6B4B8]">{SHOP_INFO.streetAddress}</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8C8]" />
                <p className="text-[#A6B4B8]">{SHOP_INFO.operatingHours}</p>
              </li>

              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8C8]" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#A6B4B8] uppercase">
                    Facebook &amp; Messenger
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={SHOP_INFO.messengerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#00C8C8] underline decoration-[#00C8C8]/60 hover:text-white"
                    >
                      Message {SHOP_INFO.messengerName}
                    </a>
                    <span aria-hidden="true" className="text-[#4B5559]">·</span>
                    <a
                      href={SHOP_INFO.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#D8E2E5] underline decoration-[#4B5559] hover:text-[#00C8C8]"
                    >
                      Facebook Profile
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Brand Bar */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#24292B] pt-7 sm:flex-row sm:items-center">
          <div>
            <p className="font-display-auto text-sm text-white">
              {SHOP_INFO.shortBrand}
            </p>
            <p className="mt-1 text-xs tracking-[0.12em] text-[#A6B4B8] uppercase">
              {SHOP_INFO.subBrand}
            </p>
          </div>

          <p className="text-xs text-[#8C9A9E]">
            &copy; {year} {SHOP_INFO.businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
