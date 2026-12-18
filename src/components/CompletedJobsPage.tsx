import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { COMPLETED_JOBS, type CompletedJobItem } from '../data/siteData';
import { PhotoFrame } from './PhotoFrame';
import { resolveAssetUrl } from '../utils/asset';

interface CompletedJobsPageProps {
  onBackHome: () => void;
  onRequestQuote: () => void;
}

interface LightboxState {
  job: CompletedJobItem;
  gallery: string[];
  index: number;
}

function CompletedJobGalleryCard({
  job,
  onOpenLightbox,
}: {
  job: CompletedJobItem;
  onOpenLightbox: (job: CompletedJobItem, gallery: string[], index: number) => void;
}) {
  const gallery =
    job.images && job.images.length > 0
      ? job.images
      : job.image
        ? [job.image]
        : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePhoto = gallery[selectedIndex] ?? job.image;

  return (
    <article className="flex flex-col border border-[#2A3033] bg-[#161616] text-white">
      <div className="group relative">
        <button
          type="button"
          onClick={() =>
            gallery.length > 0 && onOpenLightbox(job, gallery, selectedIndex)
          }
          aria-label={`Inspect ${job.vehicle} photo full screen`}
          className="block w-full cursor-zoom-in text-left"
        >
          <PhotoFrame
            image={activePhoto}
            alt={`${job.vehicle} — ${job.system}`}
            label={job.photoSlotLabel}
            recommendedFile={job.recommendedFile}
            aspectClass="aspect-[4/3] w-full"
            theme="dark"
            className="border-0 border-b border-[#2A3033]"
          />
          {gallery.length > 0 && (
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#2A3033] bg-[#0E0E0E]/85 px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#00C8C8] uppercase opacity-90 transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
              <span>Zoom</span>
            </span>
          )}
        </button>
      </div>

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

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#00C8C8] uppercase">
              <Wrench className="h-3.5 w-3.5" />
              {job.system}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A6B4B8]">
              <MapPin className="h-3.5 w-3.5 text-[#00C8C8]" />
              {job.location}
            </span>
          </div>

          <h2 className="font-display-auto mt-2.5 text-sm leading-snug text-white sm:text-base">
            {job.vehicle}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B6C3C7]">
            {job.workDone}
          </p>
        </div>
      </div>
    </article>
  );
}

export function CompletedJobsPage({
  onBackHome,
  onRequestQuote,
}: CompletedJobsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const normalized = searchQuery.trim().toLowerCase();

  const filteredJobs = COMPLETED_JOBS.filter((job) => {
    if (!normalized) return true;
    return (
      job.vehicle.toLowerCase().includes(normalized) ||
      job.system.toLowerCase().includes(normalized) ||
      job.workDone.toLowerCase().includes(normalized) ||
      job.location.toLowerCase().includes(normalized)
    );
  });

  // Keyboard navigation for full-screen Lightbox
  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((curr) =>
          curr
            ? { ...curr, index: (curr.index + 1) % curr.gallery.length }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((curr) =>
          curr
            ? {
                ...curr,
                index:
                  (curr.index - 1 + curr.gallery.length) % curr.gallery.length,
              }
            : null
        );
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightbox]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#EFF4F5] pb-20">
      {/* Page Header */}
      <section className="border-b border-[#D6E2E5] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold tracking-[0.07em] text-[#48545A] uppercase transition-colors hover:text-[#007A7A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shop Overview</span>
          </button>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3.5 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
              <h1 className="font-display-auto text-2xl leading-[1.2] text-[#111517] sm:text-3xl">
                COMPLETED CALIBRATION JOBS
              </h1>
              <p className="mt-3 max-w-[62ch] text-base text-[#48545A]">
                Real diesel injection pumps and CRDI injectors serviced, rebuilt, and flow-tested on our calibration bench. Click any photo to zoom in full screen.
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 bg-[#00C8C8] px-6 py-3.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
            >
              <span>Book a Similar Calibration</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        <div className="flex flex-col gap-3 border border-[#CFDCE0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#48545A]"
              strokeWidth={2}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by engine or pump (e.g., 4HK1, 4D56, 6SD1, Fuso 6M70, Howo, 4HF1)..."
              aria-label="Search completed jobs"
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

          <p className="font-mono text-xs text-[#48545A]">
            Showing {filteredJobs.length} of {COMPLETED_JOBS.length} job batches
          </p>
        </div>
      </section>

      {/* 2-Column Full-Page Job Gallery */}
      <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        {filteredJobs.length === 0 ? (
          <div className="border border-[#CFDCE0] bg-white p-10 text-center">
            <p className="font-display-auto text-sm text-[#111517]">
              NO COMPLETED JOBS MATCH &ldquo;{searchQuery}&rdquo;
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
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredJobs.map((job) => (
              <CompletedJobGalleryCard
                key={job.id}
                job={job}
                onOpenLightbox={(selectedJob, gallery, idx) =>
                  setLightbox({ job: selectedJob, gallery, index: idx })
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* Full-Screen Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen photo of ${lightbox.job.vehicle}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0E10]/95 text-white backdrop-blur-xs"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#242B2E] px-5 py-3.5">
            <div className="min-w-0">
              <p className="font-display-auto truncate text-xs text-white sm:text-sm">
                {lightbox.job.vehicle}
              </p>
              <p className="mt-0.5 truncate text-xs text-[#A6B4B8]">
                {lightbox.job.workDone}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="font-mono text-xs text-[#00C8C8]">
                {lightbox.index + 1} / {lightbox.gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full-screen viewer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#333C40] bg-[#161A1C] text-white hover:border-[#00C8C8] hover:text-[#00C8C8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Image + Prev/Next */}
          <div
            onClick={() => setLightbox(null)}
            className="relative flex flex-1 items-center justify-center p-4 sm:p-8"
          >
            {lightbox.gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((curr) =>
                    curr
                      ? {
                          ...curr,
                          index:
                            (curr.index - 1 + curr.gallery.length) %
                            curr.gallery.length,
                        }
                      : null
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#333C40] bg-[#111517]/90 text-white hover:border-[#00C8C8] hover:text-[#00C8C8] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={resolveAssetUrl(lightbox.gallery[lightbox.index]) ?? undefined}
              alt={`${lightbox.job.vehicle} — photo ${lightbox.index + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75vh] max-w-full border border-[#2A3033] object-contain shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            />

            {lightbox.gallery.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((curr) =>
                    curr
                      ? {
                          ...curr,
                          index: (curr.index + 1) % curr.gallery.length,
                        }
                      : null
                  );
                }}
                aria-label="Next photo"
                className="absolute right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#333C40] bg-[#111517]/90 text-white hover:border-[#00C8C8] hover:text-[#00C8C8] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {lightbox.gallery.length > 1 && (
            <div className="flex items-center justify-center gap-2 border-t border-[#242B2E] px-4 py-3">
              {lightbox.gallery.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() =>
                    setLightbox((curr) => (curr ? { ...curr, index: idx } : null))
                  }
                  aria-label={`Jump to photo ${idx + 1}`}
                  className={`h-12 w-16 cursor-pointer overflow-hidden border transition-opacity ${
                    idx === lightbox.index
                      ? 'border-[#00C8C8] opacity-100'
                      : 'border-[#333C40] opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={resolveAssetUrl(src) ?? undefined}
                    alt={`Thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
