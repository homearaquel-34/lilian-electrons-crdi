export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string | null;
  photoSlotLabel: string;
  photoSlotHint: string;
  recommendedFile: string;
}

export interface PartItem {
  id: string;
  code: string;
  name: string;
  category: 'CRDI Injectors' | 'Injection Pumps' | 'Sensors & Valves' | 'Rebuild Kits';
  compatibility: string;
  condition: 'Brand New' | 'Surplus / Tested' | 'Calibrated Ready';
  availability: 'In Stock' | 'Limited' | 'Message for Stock' | 'Sold Out';
  priceLabel: string;
  notes?: string;
  image: string | null;
  photoSlotLabel: string;
  recommendedFile: string;
}

/**
 * ============================================================================
 * GOOGLE SHEETS + APPS SCRIPT LIVE SYNC ($0 FOREVER, NO CREDIT CARD)
 * ============================================================================
 * Leave `appsScriptUrl` blank to test Owner Mode locally in your browser.
 * Follow `GOOGLE_SHEETS_SETUP.md` (2-minute setup) and paste your free
 * Google Apps Script Web App URL below so Owner Mode updates sync live
 * to all visitors on GitHub Pages.
 */
export const SHOP_SYNC_CONFIG = {
  appsScriptUrl:
    'https://script.google.com/macros/s/AKfycbwbq2W0kdO93-Z_ZzICiIEZMyedM4Vz-bADlMONJcDOfpG1M_p91dk5d36i3rMhM_jtsA/exec',
  /** Kept empty in public code — PIN is verified server-side by your private Google Apps Script */
  ownerPin: '',
};

export interface CompletedJobItem {
  id: string;
  vehicle: string;
  system: string;
  workDone: string;
  location: string;
  image: string | null;
  images?: string[];
  photoSlotLabel: string;
  recommendedFile: string;
}

/**
 * ============================================================================
 * LILIAN ELECTRON'S CRDI CALIBRATION SERVICES — EDITABLE SITE CONFIGURATION
 * ============================================================================
 * Update your shop details, Messenger URL, exact Antipolo street address,
 * business hours, parts for sale, and completed jobs right here.
 *
 * TO ADD REAL PHOTOS:
 * 1. Drop your image file into `public/images/...` (see `recommendedFile`).
 * 2. Change `image: null` to `image: '/images/your-photo.jpg'`.
 */
export const SHOP_INFO = {
  businessName: "Lilian Electron's CRDI Calibration Services",
  shortBrand: "LILIAN ELECTRON'S",
  subBrand: 'CRDI CALIBRATION SERVICES',
  phoneDisplay: '0977 676 1271',
  phoneHref: 'tel:+639776761271',
  smsHref: 'sms:+639776761271',
  messengerName: 'Lilian Abanto',
  messengerUrl: 'https://m.me/lilian.abanto.94',
  facebookUrl: 'https://www.facebook.com/lilian.abanto.94',
  locationSummary: 'Antipolo & Metro Manila',
  serviceAreas: [
    'Antipolo City',
    'Marikina',
    'Cainta & Taytay',
    'Pasig',
    'Quezon City',
    'All Metro Manila',
  ],
  streetAddress: 'Unit D 225 Sumulong Highway, Mayamot, Antipolo City, Rizal',
  /** Editable placeholder — replace with your actual shop hours */
  operatingHours: 'Monday – Saturday · 8:00 AM – 6:00 PM (Home service by appointment)',
  heroHeadline: 'PRECISION CRDI & DIESEL FUEL INJECTION CALIBRATION',
  heroDescription:
    'We repair and calibrate all kinds of Electronic and Mechanical Diesel Fuel Injection Pumps, Injectors, Common Rail Fuel Injectors, and Common Rail fuel systems — serving all vehicle types and brands across Metro Manila and Antipolo, in-shop or via home service.',
};

export const HERO_MEDIA = {
  main: {
    image: '/images/hero-main.jpg' as string | null,
    label: 'HERO PHOTO — DIESEL VEHICLE OR CRDI BENCH',
    hint: 'Recommended: 16:10 wide shot of a diesel SUV/pickup or your CRDI calibration bench',
    recommendedFile: 'public/images/hero-main.jpg',
  },
  side: {
    image: '/images/hero-detail.jpg' as string | null,
    label: 'DETAIL PHOTO — INJECTOR TESTING',
    hint: 'Recommended: 3:4 portrait shot of an injector on the test stand',
    recommendedFile: 'public/images/hero-detail.jpg',
  },
};

export const ABOUT_SECTION = {
  heading: 'BUILT FOR DIESEL PRECISION',
  paragraphs: [
    "Lilian Electron's CRDI Calibration Services specializes in restoring diesel fuel delivery to factory-grade balance. Whether your engine suffers from hard starting, black smoke, rough idling, loss of power, or high fuel consumption, we diagnose and calibrate electronic and mechanical diesel systems with methodical accuracy.",
    'We work on all types and brands of diesel vehicles — from daily-driven pickups, SUVs, and family vans to commercial light trucks. Visit our Antipolo shop or book our mobile home-service team anywhere in Metro Manila and Antipolo.',
  ],
  highlights: [
    'Electronic & mechanical diesel fuel injection pump calibration',
    'Common Rail (CRDI) injector cleaning, rebuilding & flow-testing',
    'Compatible with all diesel vehicle brands & fuel systems',
    'In-shop Antipolo service + Home-Service across Metro Manila',
    'Direct buy & sell of quality-checked diesel fuel system parts',
  ],
  photos: [
    {
      image: '/images/about-bench.jpg' as string | null,
      label: 'SHOP PHOTO 1 — CALIBRATION WORKBENCH',
      hint: 'Recommended: 4:5 shot of your calibration bench or technician working',
      recommendedFile: 'public/images/about-bench.jpg',
    },
    {
      image: '/images/about-injectors.jpg' as string | null,
      label: 'SHOP PHOTO 2 — DIESEL PUMP & INJECTOR SETUP',
      hint: 'Recommended: 4:3 close-up of cleaned injectors or injection pump assembly',
      recommendedFile: 'public/images/about-injectors.jpg',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'crdi-injectors',
    title: 'Common Rail / CRDI Injector Calibration',
    summary:
      'Complete disassembly, ultrasonic cleaning, nozzle & control valve replacement, and bench flow calibration for all Common Rail diesel injectors.',
    highlights: [
      'Fixes black smoke, knocking, and hard starting',
      'Balanced injection volume & return-flow testing',
      'Supports Denso, Bosch, Delphi & Piezo/Solenoid units',
    ],
    image: '/images/service-crdi.jpg',
    photoSlotLabel: 'SERVICE PHOTO — CRDI INJECTORS',
    photoSlotHint: '4:3 photo of Common Rail injectors on bench',
    recommendedFile: 'public/images/service-crdi.jpg',
  },
  {
    id: 'injection-pumps',
    title: 'Electronic & Mechanical Diesel Injection Pumps',
    summary:
      'Precision overhaul, resealing, timing adjustment, and pressure calibration for both electronic supply pumps and classic mechanical rotary or inline pumps.',
    highlights: [
      'High-pressure supply pump (SCV / plunger) restoration',
      'Mechanical VE rotary & inline pump calibration',
      'Restores pulling power and fuel efficiency',
    ],
    image: '/images/service-pump.jpg',
    photoSlotLabel: 'SERVICE PHOTO — INJECTION PUMP',
    photoSlotHint: '4:3 photo of diesel injection pump assembly',
    recommendedFile: 'public/images/service-pump.jpg',
  },
  {
    id: 'diagnostics',
    title: 'Fuel System Diagnostics & Troubleshooting',
    summary:
      'Accurate root-cause testing of rail pressure, injector balance, suction control valves, and fuel delivery lines before replacing parts unnecessarily.',
    highlights: [
      'Rail pressure & leak-off diagnostics',
      'Eliminates guesswork and repeat repairs',
      'Clear repair breakdown before work begins',
    ],
    image: '/images/service-diagnostics.jpg',
    photoSlotLabel: 'SERVICE PHOTO — DIAGNOSTICS',
    photoSlotHint: '4:3 photo of diagnostic scanner or pressure gauge',
    recommendedFile: 'public/images/service-diagnostics.jpg',
  },
  {
    id: 'home-service',
    title: 'Home-Service & On-Site Calibration',
    summary:
      'Cannot drive your vehicle to Antipolo? Our technicians come to your home, office, or garage anywhere in Metro Manila and Antipolo for pull-out, troubleshooting, and reinstallation.',
    highlights: [
      'Covers Antipolo & all Metro Manila cities',
      'Convenient pull-out & calibrated re-installation',
      'Ideal for stalled vehicles and busy fleet owners',
    ],
    image: '/images/service-home.jpg',
    photoSlotLabel: 'SERVICE PHOTO — HOME SERVICE',
    photoSlotHint: '4:3 photo of on-site engine bay work',
    recommendedFile: 'public/images/service-home.jpg',
  },
  {
    id: 'parts-buy-sell',
    title: 'Quality Diesel Parts Buy & Sell',
    summary:
      'We buy and sell inspected diesel fuel system parts — from CRDI injectors and supply pumps to nozzles, suction control valves, and seal kits.',
    highlights: [
      'Tested & verified components for diesel engines',
      'Fast availability checks via Facebook Messenger',
      'Fair buy-and-sell offers for usable diesel parts',
    ],
    image: '/images/service-parts.jpg',
    photoSlotLabel: 'SERVICE PHOTO — DIESEL PARTS',
    photoSlotHint: '4:3 photo of injectors, nozzles, or pump parts in stock',
    recommendedFile: 'public/images/service-parts.jpg',
  },
];

export const PARTS_FOR_SALE: PartItem[] = [
  {
    id: 'part-denso-injector',
    code: 'CRDI-INJ-01',
    name: 'CRDI Common Rail Fuel Injector Set',
    category: 'CRDI Injectors',
    compatibility: 'Toyota Hilux / Fortuner / Hiace (1KD / 2KD / 1GD)',
    condition: 'Calibrated Ready',
    availability: 'In Stock',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — CRDI INJECTOR SET',
    recommendedFile: 'public/images/parts/part-01.jpg',
  },
  {
    id: 'part-scv-valve',
    code: 'VALVE-SCV-02',
    name: 'Suction Control Valve (SCV) Assembly',
    category: 'Sensors & Valves',
    compatibility: 'Mitsubishi Montero / Strada / Isuzu D-Max',
    condition: 'Brand New',
    availability: 'In Stock',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — SCV ASSEMBLY',
    recommendedFile: 'public/images/parts/part-02.jpg',
  },
  {
    id: 'part-supply-pump',
    code: 'PUMP-HP-03',
    name: 'Common Rail High-Pressure Supply Pump',
    category: 'Injection Pumps',
    compatibility: 'Nissan Navara / Urvan / Ford Ranger',
    condition: 'Surplus / Tested',
    availability: 'Limited',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — HIGH-PRESSURE SUPPLY PUMP',
    recommendedFile: 'public/images/parts/part-03.jpg',
  },
  {
    id: 'part-nozzle-kit',
    code: 'KIT-NOZ-04',
    name: 'CRDI Injector Nozzle Tip & Control Valve Kit',
    category: 'Rebuild Kits',
    compatibility: 'Hyundai Starex / Tucson / Kia Carnival',
    condition: 'Brand New',
    availability: 'In Stock',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — NOZZLE & VALVE KIT',
    recommendedFile: 'public/images/parts/part-04.jpg',
  },
  {
    id: 'part-ve-pump',
    code: 'PUMP-MECH-05',
    name: 'Mechanical Rotary Injection Pump (Calibrated)',
    category: 'Injection Pumps',
    compatibility: 'Isuzu 4JA1 / 4JB1 / Mitsubishi 4D56',
    condition: 'Calibrated Ready',
    availability: 'Message for Stock',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — MECHANICAL ROTARY PUMP',
    recommendedFile: 'public/images/parts/part-05.jpg',
  },
  {
    id: 'part-rail-sensor',
    code: 'SENS-FRP-06',
    name: 'Common Rail Fuel Pressure Sensor',
    category: 'Sensors & Valves',
    compatibility: 'All Major CRDI Diesel Brands',
    condition: 'Brand New',
    availability: 'In Stock',
    priceLabel: 'Message for Price',
    image: null,
    photoSlotLabel: 'PART PHOTO — FUEL PRESSURE SENSOR',
    recommendedFile: 'public/images/parts/part-06.jpg',
  },
];

export const COMPLETED_JOBS: CompletedJobItem[] = [
  {
    id: 'job-batch-1',
    vehicle: 'Isuzu 4HK1 Injectors & 4D56 Injection Pumps',
    system: 'CRDI Injectors & Mechanical Rotary Pumps',
    workDone:
      'Isuzu 4HK1 4pcs injectors ready for calibration · 3pcs injection pumps for 4D56 engine with 14mm rotor head upgrade.',
    location: 'Antipolo Shop',
    image: '/images/jobs/job-4d56-pumps-2.jpg',
    images: [
      '/images/jobs/job-4d56-pumps-2.jpg',
      '/images/jobs/job-4hk1-injectors.jpg',
      '/images/jobs/job-4d56-pumps-1.jpg',
    ],
    photoSlotLabel: 'COMPLETED JOB — ISUZU 4HK1 & 4D56 PUMPS',
    recommendedFile: 'public/images/jobs/job-4d56-pumps-2.jpg',
  },
  {
    id: 'job-batch-2',
    vehicle: 'Isuzu 6SD1 HP0 Pump & Howo 380 CP2 Bosch Pump',
    system: 'Denso HP0 & Bosch CP2 Supply Pumps',
    workDone:
      'Isuzu 6SD1 HP0 pump done for calibration test and cleaning · Howo 380 CP2 Bosch pump done for calibration.',
    location: 'Antipolo Shop',
    image: '/images/jobs/job-6sd1-hp0-1.jpg',
    images: [
      '/images/jobs/job-howo-cp2.jpg',
      '/images/jobs/job-6sd1-hp0-1.jpg',
      '/images/jobs/job-6sd1-hp0-2.jpg',
    ],
    photoSlotLabel: 'COMPLETED JOB — ISUZU 6SD1 & HOWO 380 CP2',
    recommendedFile: 'public/images/jobs/job-6sd1-hp0-1.jpg',
  },
  {
    id: 'job-batch-3',
    vehicle: 'Fuso 6M70 Single EGR Injectors & Isuzu 6SD1 HP0 Pump',
    system: 'CRDI 6-Cylinder Injectors & HP0 Pump',
    workDone:
      'Fuso 6M70 single EGR 6pcs injectors done for calibration · Isuzu 6SD1 HP0 pump ready for calibration.',
    location: 'Antipolo Shop',
    image: '/images/jobs/job-fuso-6m70-1.jpg',
    images: [
      '/images/jobs/job-fuso-6m70-2.jpg',
      '/images/jobs/job-6sd1-hp0-3.jpg',
      '/images/jobs/job-fuso-6m70-1.jpg',
    ],
    photoSlotLabel: 'COMPLETED JOB — FUSO 6M70 & ISUZU 6SD1',
    recommendedFile: 'public/images/jobs/job-fuso-6m70-1.jpg',
  },
  {
    id: 'job-batch-4',
    vehicle: 'Isuzu 4HF1 Semi-Electronic Pump & Fuso 6M70 Single EGR',
    system: 'Semi-Electronic Pump & CRDI Injectors',
    workDone:
      'Isuzu 4HF1 semi-electronic injection pump done for calibration · Fuso 6M70 single EGR injector service.',
    location: 'Antipolo Shop',
    image: '/images/jobs/job-4hf1-pump.jpg',
    images: [
      '/images/jobs/job-4hf1-pump.jpg',
      '/images/jobs/job-fuso-6m70-3.jpg',
      '/images/jobs/job-fuso-6m70-4.jpg',
    ],
    photoSlotLabel: 'COMPLETED JOB — ISUZU 4HF1 & FUSO 6M70',
    recommendedFile: 'public/images/jobs/job-4hf1-pump.jpg',
  },
];

export const TRUST_GUARANTEES = [
  {
    title: 'All Diesel Brands & Systems',
    detail: 'Electronic CRDI and classic mechanical injection systems across passenger SUVs, pickups, vans, and light commercial trucks.',
  },
  {
    title: 'Antipolo Shop + Metro Manila Home Service',
    detail: 'Bring your vehicle to our shop or schedule our mobile technician to pull out, calibrate, and reinstall right at your garage.',
  },
  {
    title: 'Direct Owner Communication',
    detail: 'Talk directly with Lilian Abanto via Messenger or phone for honest diagnostics, clear pricing, and parts availability.',
  },
];

export const BRANDS_SERVICED = [
  'Toyota',
  'Mitsubishi',
  'Isuzu',
  'Ford',
  'Nissan',
  'Hyundai',
  'Kia',
  'Foton',
];

export const FUEL_SYSTEMS_SUPPORTED = [
  'Denso CRDI',
  'Bosch Common Rail',
  'Delphi Diesel',
  'Zexel Mechanical',
  'Siemens / VDO',
];
