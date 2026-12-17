import { Check } from 'lucide-react';
import { ABOUT_SECTION } from '../data/siteData';
import { PhotoFrame } from './PhotoFrame';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Staggered Photo Frames */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 lg:col-span-6">
            <div className="sm:col-span-7">
              <PhotoFrame
                image={ABOUT_SECTION.photos[0].image}
                alt="CRDI calibration bench at Lilian Electron's"
                label={ABOUT_SECTION.photos[0].label}
                hint={ABOUT_SECTION.photos[0].hint}
                recommendedFile={ABOUT_SECTION.photos[0].recommendedFile}
                aspectClass="aspect-[4/5]"
                theme="light"
              />
            </div>
            <div className="sm:col-span-5 sm:pt-12">
              <PhotoFrame
                image={ABOUT_SECTION.photos[1].image}
                alt="Cleaned diesel fuel injectors and pump setup"
                label={ABOUT_SECTION.photos[1].label}
                hint={ABOUT_SECTION.photos[1].hint}
                recommendedFile={ABOUT_SECTION.photos[1].recommendedFile}
                aspectClass="aspect-[4/4]"
                theme="dark"
              />
            </div>
          </div>

          {/* Right Copy & Trust Bullets */}
          <div className="lg:col-span-6">
            <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
            <h2 className="font-display-auto text-2xl leading-[1.25] text-[#111517] sm:text-3xl">
              {ABOUT_SECTION.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#48545A]">
              {ABOUT_SECTION.paragraphs.map((text, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {text}
                </p>
              ))}
            </div>

            <ul className="mt-8 space-y-3 border-t border-[#E4ECEE] pt-7">
              {ABOUT_SECTION.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#111517] sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#00C8C8]/20 text-[#007A7A]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
