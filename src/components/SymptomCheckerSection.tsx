import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Flame,
  Gauge,
  PowerOff,
  Truck,
} from 'lucide-react';

interface SymptomItem {
  id: string;
  label: string;
  icon: typeof Flame;
  likelyCause: string;
  whatWeCheck: string;
  recommendedService: string;
  prefillNote: string;
}

const DIESEL_SYMPTOMS: SymptomItem[] = [
  {
    id: 'black-smoke',
    label: 'Black Smoke on Acceleration',
    icon: Flame,
    likelyCause:
      'Over-fueling from worn CRDI injector nozzles, leaking control valves, or an out-of-spec diesel injection pump.',
    whatWeCheck:
      'Bench spray-pattern inspection, nozzle tip wear check, and balanced injection volume calibration across all cylinders.',
    recommendedService: 'Common Rail / CRDI Injector Calibration',
    prefillNote:
      'Symptom: Heavy black smoke on acceleration. Requesting injector / fuel system calibration check.',
  },
  {
    id: 'hard-starting',
    label: 'Hard Starting / Long Cranking',
    icon: PowerOff,
    likelyCause:
      'Excessive injector return-flow leak, low common rail pressure during cranking, or a weak high-pressure supply pump / SCV.',
    whatWeCheck:
      'Injector leak-off test, rail pressure diagnostics, and suction control valve (SCV) inspection before replacing parts.',
    recommendedService: 'Fuel System Diagnostics & Troubleshooting',
    prefillNote:
      'Symptom: Hard starting / long cranking (especially cold start). Requesting CRDI fuel pressure & injector check.',
  },
  {
    id: 'rough-idle',
    label: 'Rough Idle or Diesel Knocking',
    icon: Activity,
    likelyCause:
      'Uneven fuel delivery between cylinders, sticking injector solenoids, or fouled internal injector passages.',
    whatWeCheck:
      'Full injector teardown, ultrasonic cleaning, control valve replacement if needed, and precision flow balancing on our test bench.',
    recommendedService: 'Common Rail / CRDI Injector Calibration',
    prefillNote:
      'Symptom: Rough idling and diesel engine knocking. Requesting injector cleaning and calibration.',
  },
  {
    id: 'loss-of-power',
    label: 'Loss of Power / High Fuel Consumption',
    icon: Gauge,
    likelyCause:
      'Worn supply pump plunger or mechanical rotor head, declining injection pressure, or mistimed fuel delivery.',
    whatWeCheck:
      'Supply pump pressure output test, mechanical/electronic pump overhaul, and full calibration to restore pulling power.',
    recommendedService: 'Electronic & Mechanical Diesel Injection Pumps',
    prefillNote:
      'Symptom: Loss of pulling power and high diesel consumption. Requesting injection pump & fuel calibration check.',
  },
  {
    id: 'stalled-vehicle',
    label: "Stalled / Can't Drive to Antipolo",
    icon: Truck,
    likelyCause:
      'Sudden rail pressure loss, seized pump, or injector failure preventing the engine from starting safely.',
    whatWeCheck:
      'On-site inspection and safe pull-out of your injectors or injection pump anywhere in Metro Manila or Antipolo, followed by shop bench calibration and reinstallation.',
    recommendedService: 'Home-Service & On-Site Calibration',
    prefillNote:
      'Symptom: Vehicle cannot be driven to the shop. Requesting Home-Service troubleshooting / pull-out calibration.',
  },
];

interface SymptomCheckerSectionProps {
  onSelectDiagnosis: (serviceTitle: string, symptomNote: string) => void;
}

export function SymptomCheckerSection({
  onSelectDiagnosis,
}: SymptomCheckerSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(DIESEL_SYMPTOMS[0].id);
  const current =
    DIESEL_SYMPTOMS.find((s) => s.id === selectedId) ?? DIESEL_SYMPTOMS[0];

  return (
    <section
      id="symptom-checker"
      className="scroll-mt-20 border-y border-[#D6E2E5] bg-[#EFF4F5] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
          <h2 className="font-display-auto text-2xl leading-[1.25] text-[#111517] sm:text-3xl">
            NOT SURE WHAT YOUR DIESEL NEEDS?
          </h2>
          <p className="mt-3 text-base text-[#48545A]">
            Select the symptom your vehicle is showing to see the likely fuel-system cause and pre-fill your quote request in one click.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Symptom Selector List */}
          <div
            role="tablist"
            aria-label="Common diesel symptoms"
            className="flex flex-col gap-2 lg:col-span-5"
          >
            {DIESEL_SYMPTOMS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full cursor-pointer items-center gap-3.5 border px-4 py-3.5 text-left text-sm font-bold transition-colors ${
                    isSelected
                      ? 'border-[#111517] bg-[#161616] text-white'
                      : 'border-[#CFDCE0] bg-white text-[#1F272B] hover:border-[#007A7A] hover:text-[#007A7A]'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center ${
                      isSelected
                        ? 'bg-[#00C8C8] text-[#0B1214]'
                        : 'bg-[#EFF4F5] text-[#007A7A]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Diagnosis Detail Card */}
          <div
            role="tabpanel"
            className="flex flex-col justify-between border border-[#CFDCE0] bg-white p-6 shadow-[0_18px_36px_-24px_rgba(17,21,23,0.25)] sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="inline-block border border-[#007A7A]/30 bg-[#00C8C8]/15 px-2.5 py-1 text-[11px] font-bold tracking-[0.07em] text-[#006666] uppercase">
                Recommended: {current.recommendedService}
              </span>

              <h3 className="font-display-auto mt-4 text-lg text-[#111517] sm:text-xl">
                {current.label}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#E7EFF1] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase">
                    Likely Fuel-System Cause
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#111517]">
                    {current.likelyCause}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase">
                    How Our Shop Fixes It
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#111517]">
                    {current.whatWeCheck}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7EFF1] pt-5">
              <p className="text-xs font-medium text-[#48545A]">
                Works for all diesel SUVs, pickups, vans, and commercial trucks.
              </p>

              <button
                type="button"
                onClick={() =>
                  onSelectDiagnosis(
                    current.recommendedService,
                    current.prefillNote
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 bg-[#00C8C8] px-5 py-3 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
              >
                <span>Pre-Fill Booking for This Issue</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
