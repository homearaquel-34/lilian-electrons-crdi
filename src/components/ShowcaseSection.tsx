import { ArrowRight, MapPin, PanelRightOpen, Wrench } from 'lucide-react';
import { COMPLETED_JOBS, PARTS_FOR_SALE } from '../data/siteData';
import { resolveAssetUrl } from '../utils/asset';
import type { PartsJobsSubTab } from './SideTabDrawer';

interface ShowcaseSectionProps {
  onOpenDrawer: (subTab: PartsJobsSubTab) => void;
}

export function ShowcaseSection({ onOpenDrawer }: ShowcaseSectionProps) {
  const featuredJobs = COMPLETED_JOBS.slice(0, 3);

  return (
    <section
      id="showcase"
      className="scroll-mt-20 border-y border-[#D6E2E5] bg-[#EFF4F5] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Compact Banner Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 h-[3px] w-14 bg-[#00C8C8]" aria-hidden="true" />
            <h2 className="font-display-auto text-2xl leading-[1.25] text-[#111517] sm:text-3xl">
              FEATURED WORK &amp; PARTS CATALOG
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#48545A]">
              Inspect our recent diesel pump and CRDI injector calibration jobs below, or open the side catalog to view all completed jobs and available parts for sale.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-nowrap">
            <button
              type="button"
              onClick={() => onOpenDrawer('jobs')}
              className="inline-flex cursor-pointer items-center gap-2.5 bg-[#00C8C8] px-6 py-3.5 text-xs font-bold tracking-[0.08em] text-[#0B1214] uppercase transition-colors hover:bg-[#00AEAE]"
            >
              <Wrench className="h-4 w-4" strokeWidth={2.25} />
              <span>All Completed Jobs ({COMPLETED_JOBS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenDrawer('parts')}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#111517] bg-white px-5 py-3.5 text-xs font-bold tracking-[0.07em] text-[#111517] uppercase transition-colors hover:border-[#007A7A] hover:text-[#007A7A]"
            >
              <PanelRightOpen className="h-4 w-4" strokeWidth={2} />
              <span>Parts For Sale ({PARTS_FOR_SALE.length})</span>
            </button>
          </div>
        </div>

        {/* 3-Column Real Completed Jobs Strip */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {featuredJobs.map((job) => {
            const photoCount = job.images?.length ?? (job.image ? 1 : 0);
            return (
              <button
                key={job.id}
                type="button"
                onClick={() => onOpenDrawer('jobs')}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden border border-[#2A3033] bg-[#161616] text-left text-white transition-colors hover:border-[#00C8C8]"
              >
                {job.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#2A3033] bg-[#111415]">
                    <img
                      src={resolveAssetUrl(job.image) ?? undefined}
                      alt={job.vehicle}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    {photoCount > 1 && (
                      <span className="absolute right-3 bottom-3 border border-[#2A3033] bg-[#0E0E0E]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#00C8C8]">
                        {photoCount} Photos
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.07em] text-[#00C8C8] uppercase">
                        <Wrench className="h-3.5 w-3.5" />
                        Completed Job
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#A6B4B8]">
                        <MapPin className="h-3 w-3 text-[#00C8C8]" />
                        {job.location}
                      </span>
                    </div>

                    <h3 className="font-display-auto mt-3 text-sm leading-snug text-white">
                      {job.vehicle}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#B6C3C7]">
                      {job.workDone}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#2A3033] pt-3 text-xs font-bold">
                    <span className="truncate text-[#A6B4B8] uppercase">
                      {job.system}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[#00C8C8] uppercase">
                      View Gallery
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
