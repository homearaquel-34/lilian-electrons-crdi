import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BRANDS_SERVICED,
  FUEL_SYSTEMS_SUPPORTED,
  SERVICES,
  SHOP_INFO,
  TRUST_GUARANTEES,
} from '../data/siteData';

interface BookingSectionProps {
  preselectedService: string;
  prefilledNotes: string;
}

export function BookingSection({
  preselectedService,
  prefilledNotes,
}: BookingSectionProps) {
  const [serviceType, setServiceType] = useState(
    preselectedService || SERVICES[0].title
  );
  const [serviceMode, setServiceMode] = useState<'Antipolo Shop Visit' | 'Home Service (Metro Manila / Antipolo)'>(
    'Antipolo Shop Visit'
  );
  const [vehicle, setVehicle] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState(prefilledNotes);
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  function buildInquiryMessage() {
    const lines = [
      `Hi Lilian Electron's CRDI Calibration Services!`,
      `Service / Inquiry: ${serviceType}`,
      `Preferred Setup: ${serviceMode}`,
      vehicle.trim() ? `Vehicle: ${vehicle.trim()}` : null,
      customerName.trim() ? `Name: ${customerName.trim()}` : null,
      customerPhone.trim() ? `Contact #: ${customerPhone.trim()}` : null,
      notes.trim() ? `Details: ${notes.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const missingFields: string[] = [];
    if (!vehicle.trim()) missingFields.push('Vehicle Brand, Model & Year');
    if (!customerName.trim() && !customerPhone.trim()) {
      missingFields.push('Your Name or Mobile Number');
    }

    if (missingFields.length > 0) {
      setValidationError(`Please enter ${missingFields.join(' and ')} so we can give you an accurate quote.`);
      setCopiedMessage(null);
      return;
    }

    setValidationError(null);
    const message = buildInquiryMessage();
    setCopiedMessage(message);

    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('fallback');
    }
  }

  const smsBody = encodeURIComponent(buildInquiryMessage());

  return (
    <section id="booking" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Genuine Workshop Trust Guarantees + All Brands Serviced */}
          <div className="lg:col-span-6">
            <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
            <h2 className="font-display-auto text-2xl leading-[1.25] text-[#111517] sm:text-3xl">
              WHY VEHICLE OWNERS CHOOSE US
            </h2>

            <div className="mt-8 space-y-6">
              {TRUST_GUARANTEES.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 border-b border-[#E7EFF1] pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-[#EFF4F5] text-[#007A7A]">
                    <ShieldCheck className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111517]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#48545A]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* All Brands & Fuel Systems Matrix */}
            <div className="mt-10 border border-[#D6E2E5] bg-[#EFF4F5] p-6">
              <h3 className="font-display-auto text-sm text-[#111517]">
                ALL DIESEL BRANDS &amp; FUEL SYSTEMS SERVICED
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {BRANDS_SERVICED.map((brand) => (
                  <span
                    key={brand}
                    className="border border-[#C6D5D9] bg-white px-3 py-1.5 text-xs font-bold tracking-[0.04em] text-[#111517] uppercase"
                  >
                    {brand}
                  </span>
                ))}
                <span className="border border-[#007A7A]/40 bg-[#00C8C8]/15 px-3 py-1.5 text-xs font-bold tracking-[0.04em] text-[#006666] uppercase">
                  + All Other Diesel Brands
                </span>
              </div>

              <div className="mt-5 border-t border-[#D6E2E5] pt-4">
                <p className="text-xs font-bold tracking-[0.06em] text-[#48545A] uppercase">
                  Fuel Injection Systems
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#111517]">
                  {FUEL_SYSTEMS_SUPPORTED.join(' · ')}
                </p>
              </div>
            </div>

            {/* Free Embedded Shop Location Map & Coverage Card ($0 OpenStreetMap) */}
            <div className="mt-6 border border-[#D6E2E5] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4ECEE] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#007A7A]" strokeWidth={2.2} />
                  <h3 className="font-display-auto text-xs text-[#111517]">
                    ANTIPOLO SHOP &amp; METRO MANILA COVERAGE
                  </h3>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Antipolo+City+Rizal"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#007A7A] hover:text-[#111517]"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="h-48 w-full bg-[#E4ECEE]">
                <iframe
                  title="Antipolo City & Metro Manila Service Area Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=121.02%2C14.52%2C121.26%2C14.66&layer=mapnik&marker=14.5863%2C121.1753"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
                <div className="text-xs text-[#48545A]">
                  <p className="font-bold text-[#111517]">{SHOP_INFO.operatingHours}</p>
                  <p className="mt-0.5">{SHOP_INFO.streetAddress}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setServiceMode('Home Service (Metro Manila / Antipolo)')}
                  className="shrink-0 cursor-pointer border border-[#111517] bg-[#F8FAFB] px-3.5 py-2 text-[11px] font-bold tracking-[0.06em] text-[#111517] uppercase transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
                >
                  Select Home Service
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White "BOOK A SERVICE NOW" Card (Dribbble Signature Component) */}
          <div className="lg:col-span-6">
            <div className="border border-[#CFDCE0] bg-white p-6 shadow-[0_24px_48px_-24px_rgba(17,21,23,0.22)] sm:p-8">
              <h3 className="font-display-auto text-lg text-[#111517] sm:text-xl">
                BOOK A SERVICE NOW
              </h3>
              <p className="mt-2 text-sm text-[#48545A]">
                Fill out your details below to copy a ready-to-send inquiry for Facebook Messenger (<strong className="text-[#111517]">{SHOP_INFO.messengerName}</strong>) or send via SMS/call.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Service Selection */}
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Select Service
                  </label>
                  <select
                    id="service-select"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-3 text-sm font-medium text-[#111517] transition-colors focus:border-[#00C8C8] focus:bg-white"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Shop Visit vs Home Service Toggle */}
                <fieldset>
                  <legend className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase">
                    Service Location
                  </legend>
                  <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(
                      [
                        'Antipolo Shop Visit',
                        'Home Service (Metro Manila / Antipolo)',
                      ] as const
                    ).map((mode) => {
                      const active = serviceMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setServiceMode(mode)}
                          className={`cursor-pointer border px-3 py-2.5 text-left text-xs font-bold transition-colors ${
                            active
                              ? 'border-[#111517] bg-[#111517] text-white'
                              : 'border-[#C6D5D9] bg-[#F8FAFB] text-[#48545A] hover:border-[#111517] hover:text-[#111517]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Vehicle Info */}
                <div>
                  <label
                    htmlFor="vehicle-input"
                    className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Vehicle Brand, Model &amp; Year <span className="text-[#007A7A]">*</span>
                  </label>
                  <input
                    id="vehicle-input"
                    type="text"
                    value={vehicle}
                    onChange={(e) => {
                      setVehicle(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="e.g., 2018 Toyota Hilux 2.4 / Mitsubishi Montero"
                    className={`mt-1.5 w-full border bg-[#F8FAFB] px-3.5 py-3 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white ${
                      validationError && !vehicle.trim()
                        ? 'border-[#C93B2B]'
                        : 'border-[#C6D5D9]'
                    }`}
                  />
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name-input"
                      className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase"
                    >
                      Your Name <span className="text-[#007A7A]">*</span>
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="Full name"
                      className={`mt-1.5 w-full border bg-[#F8FAFB] px-3.5 py-3 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white ${
                        validationError && !customerName.trim() && !customerPhone.trim()
                          ? 'border-[#C93B2B]'
                          : 'border-[#C6D5D9]'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone-input"
                      className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase"
                    >
                      Your Mobile Number
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="09XX XXX XXXX"
                      className="tabular-spec mt-1.5 w-full border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-3 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Symptoms or Part Notes */}
                <div>
                  <label
                    htmlFor="notes-input"
                    className="block text-xs font-bold tracking-[0.07em] text-[#111517] uppercase"
                  >
                    Symptoms, Location, or Part Inquiry
                  </label>
                  <textarea
                    id="notes-input"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Black smoke on acceleration, hard starting, or inquiring about a specific CRDI part"
                    className="mt-1.5 w-full resize-y border border-[#C6D5D9] bg-[#F8FAFB] px-3.5 py-3 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white"
                  />
                </div>

                {validationError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-[#C93B2B] bg-[#FDF2F2] p-3.5 text-sm text-[#8F1D14]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C93B2B]" />
                    <span>{validationError}</span>
                  </div>
                )}

                {/* Primary Cyan Submit */}
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#00C8C8] px-6 py-4 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
                >
                  <Copy className="h-4 w-4" strokeWidth={2.25} />
                  <span>Copy Inquiry &amp; Message on Messenger</span>
                </button>
              </form>

              {/* Inline Confirmation & Messenger Launch Panel */}
              {copiedMessage && (
                <div
                  role="status"
                  className="mt-5 border border-[#007A7A] bg-[#EFF4F5] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#007A7A]" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#111517]">
                        {copyStatus === 'copied'
                          ? 'Inquiry copied to your clipboard!'
                          : 'Your inquiry message is ready below — select & copy it:'}
                      </p>
                      <pre className="mt-2 overflow-x-auto border border-[#CFDCE0] bg-white p-3 font-mono text-xs whitespace-pre-wrap text-[#111517]">
                        {copiedMessage}
                      </pre>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={SHOP_INFO.messengerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#111517] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#007A7A]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Open Messenger ({SHOP_INFO.messengerName})</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={`${SHOP_INFO.smsHref}?body=${smsBody}`}
                          className="inline-flex items-center gap-2 border border-[#111517] bg-white px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#111517] uppercase transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>Send via SMS</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Call Strip (matching Dribbble cyan phone highlight) */}
              <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-[#E4ECEE] pt-5 sm:flex-row">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#48545A]">
                  <Check className="h-4 w-4 text-[#007A7A]" />
                  <span>Prefer to call directly?</span>
                </div>

                <a
                  href={SHOP_INFO.phoneHref}
                  className="font-display-auto tabular-spec inline-flex items-center gap-2 text-lg text-[#007A7A] transition-colors hover:text-[#111517]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
