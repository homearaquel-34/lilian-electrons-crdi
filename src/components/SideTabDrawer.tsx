import { useEffect, useState } from 'react';
import {
  MapPin,
  MessageCircle,
  Search,
  Tag,
  Wrench,
  X,
} from 'lucide-react';
import {
  COMPLETED_JOBS,
  PARTS_FOR_SALE,
  type CompletedJobItem,
  type PartItem,
} from '../data/siteData';
import { PhotoFrame } from './PhotoFrame';
import { resolveAssetUrl } from '../utils/asset';

export type SideTabSectionId = 'parts-and-jobs';
export type PartsJobsSubTab = 'parts' | 'jobs';

interface SideTabSectionConfig {
  id: SideTabSectionId;
  label: string;
}

/**
 * Extensible side-tab sections registry.
 * Add new sections here (e.g. 'symptoms-guide', 'quick-contact') and render
 * their panel below to expand the drawer without changing its shell.
 */
export const SIDE_TAB_SECTIONS: SideTabSectionConfig[] = [
  { id: 'parts-and-jobs', label: 'Parts & Jobs' },
];

const PART_CATEGORIES = [
  'All',
  'CRDI Injectors',
  'Injection Pumps',
  'Sensors & Valves',
  'Rebuild Kits',
] as const;

interface SideTabDrawerProps {
  isOpen: boolean;
  activeSubTab: PartsJobsSubTab;
  onClose: () => void;
  onSubTabChange: (subTab: PartsJobsSubTab) => void;
  onInquirePart: (part: PartItem) => void;
  onSellPartInquiry: () => void;
}

function CompletedJobCard({ job }: { job: CompletedJobItem }) {
  const gallery = job.images && job.images.length > 0 ? job.images : job.image ? [job.image] : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePhoto = gallery[selectedIndex] ?? job.image;

  return (
    <article className="border border-[#2A3033] bg-[#161616] text-white">
      <PhotoFrame
        image={activePhoto}
        alt={`${job.vehicle} — ${job.system}`}
        label={job.photoSlotLabel}
        recommendedFile={job.recommendedFile}
        aspectClass="aspect-[4/3] w-full"
        theme="dark"
        className="border-0 border-b border-[#2A3033]"
      />

      {gallery.length > 1 && (
        <div className="flex items-center gap-2 border-b border-[#2A3033] bg-[#111415] px-4 py-2.5">
          {gallery.map((src, idx) => {
            const isCurrent = idx === selectedIndex;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View photo ${idx + 1} of ${job.vehicle}`}
                className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden border transition-colors ${
                  isCurrent
                    ? 'border-[#00C8C8] opacity-100'
                    : 'border-[#333C40] opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={resolveAssetUrl(src) ?? undefined}
                  alt={`${job.vehicle} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[11px] text-[#A6B4B8]">
            {selectedIndex + 1} / {gallery.length}
          </span>
        </div>
      )}

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.08em] text-[#00C8C8] uppercase">
            {job.system}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A6B4B8]">
            <MapPin className="h-3.5 w-3.5 text-[#00C8C8]" />
            {job.location}
          </span>
        </div>
        <h3 className="font-display-auto mt-2 text-sm text-white sm:text-base">
          {job.vehicle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#B6C3C7]">
          {job.workDone}
        </p>
      </div>
    </article>
  );
}

export function SideTabDrawer({
  isOpen,
  activeSubTab,
  onClose,
  onSubTabChange,
  onInquirePart,
  onSellPartInquiry,
}: SideTabDrawerProps) {
  const [activeSection, setActiveSection] =
    useState<SideTabSectionId>('parts-and-jobs');
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PART_CATEGORIES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Close on Escape and lock body scroll while drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredParts = PARTS_FOR_SALE.filter((part) => {
    const matchesCategory =
      selectedCategory === 'All' || part.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      part.name.toLowerCase().includes(normalizedQuery) ||
      part.code.toLowerCase().includes(normalizedQuery) ||
      part.compatibility.toLowerCase().includes(normalizedQuery) ||
      part.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredJobs = COMPLETED_JOBS.filter((job) => {
    if (!normalizedQuery) return true;
    return (
      job.vehicle.toLowerCase().includes(normalizedQuery) ||
      job.system.toLowerCase().includes(normalizedQuery) ||
      job.workDone.toLowerCase().includes(normalizedQuery) ||
      job.location.toLowerCase().includes(normalizedQuery)
    );
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Parts for Sale and Completed Jobs Catalog"
    >
          {/* Dimmed Backdrop */}
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1012]/65 backdrop-blur-[2px] transition-opacity"
          />

          {/* Slide-Over Drawer Panel (~640px desktop, full width mobile) */}
          <aside className="relative z-10 flex h-full w-full max-w-[660px] flex-col border-l border-[#CFDCE0] bg-[#EFF4F5] text-[#111517] shadow-[-16px_0_48px_-12px_rgba(11,18,20,0.45)]">
            {/* Drawer Top Header */}
            <div className="border-b border-[#2A3033] bg-[#161616] px-5 py-4 text-white sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-5 w-[3px] bg-[#00C8C8]"
                  />
                  <h2 className="font-display-auto text-sm text-white sm:text-base">
                    PARTS FOR SALE &amp; COMPLETED JOBS
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close side panel"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#333C40] bg-[#1F2224] text-[#D8E2E5] transition-colors hover:border-[#00C8C8] hover:text-[#00C8C8]"
                >
                  <X className="h-4 w-4" strokeWidth={2.25} />
                </button>
              </div>

              {/* Extensible Section-Tab Bar (auto-expands when more sections are added) */}
              {SIDE_TAB_SECTIONS.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Side panel sections"
                  className="mt-4 flex flex-wrap gap-2 border-t border-[#2A3033] pt-3"
                >
                  {SIDE_TAB_SECTIONS.map((sec) => {
                    const isCurrent = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => setActiveSection(sec.id)}
                        className={`cursor-pointer border px-3 py-1.5 text-xs font-bold tracking-[0.07em] uppercase transition-colors ${
                          isCurrent
                            ? 'border-[#00C8C8] bg-[#00C8C8] text-[#0B1214]'
                            : 'border-[#333C40] bg-transparent text-[#A6B4B8] hover:text-white'
                        }`}
                      >
                        {sec.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sticky Search + Sub-Tab Controls */}
            {activeSection === 'parts-and-jobs' && (
              <div className="border-b border-[#CFDCE0] bg-white px-5 py-4 sm:px-6">
                {/* Search Input */}
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#48545A]"
                    strokeWidth={2}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search vehicle brand, part name, or code (e.g., Hilux, SCV, Montero)..."
                    aria-label="Search parts and completed jobs"
                    className="w-full border border-[#C6D5D9] bg-[#F8FAFB] py-2.5 pr-9 pl-10 text-sm text-[#111517] placeholder:text-[#6B7A80] focus:border-[#00C8C8] focus:bg-white"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[#48545A] hover:text-[#111517]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Parts vs Jobs Sub-Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Catalog view"
                  className="mt-3 grid grid-cols-2 border border-[#111517] bg-[#EFF4F5] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubTab === 'parts'}
                    onClick={() => onSubTabChange('parts')}
                    className={`inline-flex cursor-pointer items-center justify-center gap-2 px-3 py-2 text-xs font-bold tracking-[0.06em] uppercase transition-colors ${
                      activeSubTab === 'parts'
                        ? 'bg-[#111517] text-white'
                        : 'text-[#48545A] hover:text-[#111517]'
                    }`}
                  >
                    <Tag className="h-3.5 w-3.5" />
                    <span>Parts For Sale ({filteredParts.length})</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubTab === 'jobs'}
                    onClick={() => onSubTabChange('jobs')}
                    className={`inline-flex cursor-pointer items-center justify-center gap-2 px-3 py-2 text-xs font-bold tracking-[0.06em] uppercase transition-colors ${
                      activeSubTab === 'jobs'
                        ? 'bg-[#111517] text-white'
                        : 'text-[#48545A] hover:text-[#111517]'
                    }`}
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    <span>Completed Jobs ({filteredJobs.length})</span>
                  </button>
                </div>

                {/* Category Filter Chips (Parts Tab Only) */}
                {activeSubTab === 'parts' && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {PART_CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`cursor-pointer border px-2.5 py-1.5 text-[11px] font-bold tracking-[0.05em] uppercase transition-colors ${
                            active
                              ? 'border-[#00C8C8] bg-[#00C8C8] text-[#0B1214]'
                              : 'border-[#C6D5D9] bg-[#F8FAFB] text-[#48545A] hover:border-[#111517] hover:text-[#111517]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {activeSection === 'parts-and-jobs' && activeSubTab === 'parts' && (
                <>
                  {filteredParts.length === 0 ? (
                    <div className="border border-[#CFDCE0] bg-white p-8 text-center">
                      <p className="text-sm font-bold text-[#111517]">
                        No matching parts found for &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="mt-1.5 text-sm text-[#48545A]">
                        We may still have it in our Antipolo stockroom — clear the search or message Lilian Abanto directly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory('All');
                        }}
                        className="mt-4 cursor-pointer border border-[#111517] bg-white px-4 py-2 text-xs font-bold tracking-[0.06em] text-[#111517] uppercase hover:bg-[#111517] hover:text-white"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {filteredParts.map((part) => (
                        <article
                          key={part.id}
                          className="flex flex-col border border-[#CFDCE0] bg-white"
                        >
                          <PhotoFrame
                            image={part.image}
                            alt={part.name}
                            label={part.photoSlotLabel}
                            recommendedFile={part.recommendedFile}
                            aspectClass="aspect-[4/3] w-full"
                            theme="light"
                            className="border-0 border-b border-[#CFDCE0]"
                          />

                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-[11px] font-medium text-[#48545A]">
                                  {part.code}
                                </span>
                                <span
                                  className={`border px-2 py-0.5 text-[10px] font-bold tracking-[0.05em] uppercase ${
                                    part.availability === 'In Stock'
                                      ? 'border-[#007A7A]/30 bg-[#00C8C8]/15 text-[#006666]'
                                      : 'border-[#C6D5D9] bg-[#EFF4F5] text-[#48545A]'
                                  }`}
                                >
                                  {part.availability}
                                </span>
                              </div>

                              <h3 className="mt-2.5 text-base font-bold leading-snug text-[#111517]">
                                {part.name}
                              </h3>

                              <p className="mt-1 text-xs leading-relaxed text-[#48545A]">
                                Fits:{' '}
                                <span className="font-semibold text-[#111517]">
                                  {part.compatibility}
                                </span>
                              </p>

                              <div className="mt-3 flex items-center justify-between border-t border-[#EDF3F4] pt-2.5 text-xs">
                                <span className="font-semibold tracking-[0.04em] text-[#48545A] uppercase">
                                  {part.condition}
                                </span>
                                <span className="tabular-spec font-bold text-[#007A7A]">
                                  {part.priceLabel}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onInquirePart(part)}
                              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#111517] px-3.5 py-2.5 text-[11px] font-bold tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#00C8C8] hover:text-[#0B1214]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Inquire on Messenger</span>
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Buy & Sell Footer Strip Inside Drawer */}
                  <div className="mt-5 border border-[#111517] bg-white p-4">
                    <p className="font-display-auto text-xs text-[#111517]">
                      SELLING SURPLUS DIESEL PARTS?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#48545A]">
                      We also buy usable CRDI injectors, injection pumps, and diesel fuel components.
                    </p>
                    <button
                      type="button"
                      onClick={onSellPartInquiry}
                      className="mt-3 w-full cursor-pointer bg-[#00C8C8] px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
                    >
                      Offer Parts to Sell
                    </button>
                  </div>
                </>
              )}

              {activeSection === 'parts-and-jobs' && activeSubTab === 'jobs' && (
                <>
                  {filteredJobs.length === 0 ? (
                    <div className="border border-[#CFDCE0] bg-white p-8 text-center">
                      <p className="text-sm font-bold text-[#111517]">
                        No completed jobs match &ldquo;{searchQuery}&rdquo;
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="mt-4 cursor-pointer border border-[#111517] bg-white px-4 py-2 text-xs font-bold tracking-[0.06em] text-[#111517] uppercase hover:bg-[#111517] hover:text-white"
                      >
                        Show All Completed Jobs
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {filteredJobs.map((job) => (
                        <CompletedJobCard key={job.id} job={job} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </aside>
        </div>
  );
}
