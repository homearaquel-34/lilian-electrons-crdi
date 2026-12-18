import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Sliders,
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    icon: ClipboardCheck,
    title: 'Inspect & Bench Test',
    detail:
      'We inspect your injectors or injection pump on our test bench first—checking spray pattern, rail pressure, and return-flow balance before recommending any parts.',
  },
  {
    icon: Sliders,
    title: 'Clean, Rebuild & Calibrate',
    detail:
      'Components are disassembled, ultrasonically cleaned, fitted with new nozzles, valves, or seal kits as needed, and calibrated to factory-grade fuel delivery.',
  },
  {
    icon: CheckCircle2,
    title: 'Reinstall & Road-Ready Check',
    detail:
      'Calibrated units are reinstalled with fresh copper washers (in our Antipolo shop or via Home Service) and verified for smooth idle, power, and clean exhaust.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'How does your Home Service work in Metro Manila and Antipolo?',
    answer:
      'If you cannot drive your vehicle to our Antipolo shop, our technician visits your home, garage, or office to troubleshoot and safely pull out the injectors or injection pump. We perform precision bench calibration at our shop and return to reinstall and test your engine.',
  },
  {
    question: 'Can my CRDI injectors be calibrated, or do I need brand-new ones?',
    answer:
      'In many cases, worn nozzles, control valves, or carbon build-up can be rebuilt and calibrated at a fraction of the cost of brand-new injectors. We always bench-test first and show you honest findings before recommending replacement.',
  },
  {
    question: 'How long does injector or injection pump calibration usually take?',
    answer:
      'Standard 4-cylinder CRDI injector cleaning and calibration is often completed within the day depending on parts needed and queue. Full mechanical/electronic pump overhauls or 6-cylinder truck sets may take 1–2 days. Message us your vehicle model for an exact estimate.',
  },
  {
    question: 'What diesel vehicle brands and fuel systems do you handle?',
    answer:
      'We service all diesel brands—including Toyota, Mitsubishi, Isuzu, Ford, Nissan, Hyundai, Kia, Foton, Fuso, and Howo—covering Denso CRDI, Bosch Common Rail (CP2/CP3), Delphi, Zexel, and classic mechanical rotary or inline pumps.',
  },
  {
    question: 'Do you also sell or buy spare diesel fuel system parts?',
    answer:
      'Yes! Visit our Parts Shop directly from the left menu to browse calibrated injectors, supply pumps, SCVs, and rebuild kits—or message Lilian Abanto if you have surplus usable diesel parts to sell.',
  },
];

export function ProcessFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-[#D6E2E5] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Part 1: 3-Step Calibration Process */}
        <div>
          <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
          <h2 className="font-display-auto text-2xl leading-[1.25] text-[#111517] sm:text-3xl">
            HOW CALIBRATION WORKS
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="border border-[#D6E2E5] bg-[#EFF4F5] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center bg-[#161616] text-[#00C8C8]">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display-auto mt-4 text-sm text-[#111517]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#48545A]">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Collapsible FAQ Accordion */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E4ECEE] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display-auto text-xl leading-[1.3] text-[#111517] sm:text-2xl">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#48545A]">
              Quick answers about bench testing, Home Service coverage, turnaround time, and parts availability before you book.
            </p>
          </div>

          <div className="divide-y divide-[#DCE7EA] border-y border-[#DCE7EA] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-bold text-[#111517] transition-colors hover:text-[#007A7A] sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#007A7A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#48545A]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
