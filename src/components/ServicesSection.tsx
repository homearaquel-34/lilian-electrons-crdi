import { ArrowRight, Check, MapPin, Phone } from 'lucide-react';
import { SERVICES, SHOP_INFO } from '../data/siteData';
import { PhotoFrame } from './PhotoFrame';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-20 bg-[#161616] py-20 text-[#F4F7F8] lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Column (Dribbble Dark Services Pattern) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
              <h2 className="font-display-auto text-2xl leading-[1.28] text-white sm:text-3xl">
                WHERE THE REAL PRECISION HAPPENS
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#A6B4B8]">
                Every diesel pump and Common Rail injector is inspected, cleaned, and calibrated to restore power, economy, and clean exhaust across all vehicle brands.
              </p>

              <div className="mt-8 border-t border-[#2A3033] pt-6">
                <p className="flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#00C8C8] uppercase">
                  <MapPin className="h-4 w-4" strokeWidth={2} />
                  <span>Shop &amp; Home-Service Coverage</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C6D1D4]">
                  {SHOP_INFO.serviceAreas.join(', ')}
                </p>
              </div>

              <div className="mt-6 border border-[#2A3033] bg-[#1C2022] p-5">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#A6B4B8] uppercase">
                  Need urgent diesel troubleshooting?
                </p>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="font-display-auto tabular-spec mt-2 inline-flex items-center gap-2.5 text-lg text-[#00C8C8] transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Vertically Stacked Service Blocks */}
          <div className="space-y-8 lg:col-span-8">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="scroll-mt-24 grid grid-cols-1 gap-6 border border-[#2A3033] bg-[#1C2022] p-5 sm:grid-cols-12 sm:p-6"
              >
                <div className="min-w-0 sm:col-span-5">
                  <PhotoFrame
                    image={service.image}
                    alt={service.title}
                    label={service.photoSlotLabel}
                    hint={service.photoSlotHint}
                    recommendedFile={service.recommendedFile}
                    aspectClass="aspect-[4/3] w-full"
                    theme="dark"
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between sm:col-span-7">
                  <div>
                    <h3 className="font-display-auto text-base leading-snug text-white sm:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B6C3C7] sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {service.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[#D8E2E5]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8C8]"
                            strokeWidth={2.5}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="btn-cyan-underline cursor-pointer"
                    >
                      <span>Inquire About Service</span>
                      <ArrowRight className="h-4 w-4 text-[#00C8C8]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Inline Dark CTA Box (matching Dribbble Concept 2 footer block) */}
            <div className="flex flex-col justify-between gap-6 border border-[#00C8C8]/40 bg-[#111415] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="font-display-auto text-lg text-white sm:text-xl">
                  READY TO CALIBRATE YOUR DIESEL?
                </h3>
                <p className="mt-2 max-w-[48ch] text-sm text-[#A6B4B8]">
                  Book an Antipolo shop visit or request a Metro Manila home-service schedule directly with Lilian Abanto.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService('Common Rail / CRDI Injector Calibration')}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#00C8C8] px-6 py-3.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
