import type { ProjectItem } from '../../data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Displays the real enhanced project screenshot when available,
 * otherwise renders a clean CSS system overview diagram derived
 * directly from the project's documented architecture.
 */
export function ProjectPreview({ project, className = '' }: ProjectPreviewProps) {
  if (project.screenshotUrl) {
    return (
      <div
        className={`relative overflow-hidden border border-border-token bg-surface/75 p-2.5 transition-colors duration-300 group-hover:border-border-strong sm:p-3 ${className}`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden border border-border-token/70 bg-bg">
          <img
            src={project.screenshotUrl}
            alt={project.screenshotAlt || `${project.title} preview`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.018]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border border-border-token bg-surface/75 p-3.5 sm:p-6 ${className}`}
    >
      <div className="relative flex min-h-[240px] w-full flex-col justify-between overflow-hidden border border-border-token bg-bg p-4 transition-colors duration-300 group-hover:border-border-strong sm:aspect-[16/10] sm:min-h-0 sm:p-7">
        {/* Subtle header chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-border-token pb-3">
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:tracking-[0.18em]">
            {project.number} / {project.title}
          </span>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-terracotta sm:text-[9.5px] sm:tracking-[0.16em]">
            System Overview
          </span>
        </div>

        {/* Distinct schematic per project */}
        <div className="relative flex flex-1 items-center justify-center py-4">
          {project.previewKind === 'flowpilot' && <FlowPilotSchematic />}
          {project.previewKind === 'rastramanthan' && <RastramanthanSchematic />}
          {project.previewKind === 'seekhsetu' && <SeekhSetuSchematic />}
        </div>

        {/* Footer metadata */}
        <div className="flex items-center justify-between gap-2 border-t border-border-token pt-3 font-mono text-[9.5px] uppercase tracking-[0.13em] text-muted sm:tracking-[0.15em]">
          <span className="truncate">{project.category}</span>
          <span className="hidden shrink-0 sm:inline">{project.stack.slice(0, 3).join(' · ')}</span>
        </div>
      </div>
    </div>
  );
}

function FlowPilotSchematic() {
  return (
    <div
      aria-hidden="true"
      className="preview-grid flex h-full w-full items-center justify-center border border-border-token/70 p-3 sm:px-4 sm:py-4"
    >
      <div className="flex w-full max-w-[440px] flex-col items-stretch justify-between gap-0 sm:flex-row sm:items-center sm:gap-2.5">
        {/* Trigger node */}
        <div className="flex flex-1 items-baseline justify-between border border-border-strong bg-bg px-3 py-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:block sm:px-3.5 sm:py-4">
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-terracotta">
              01
            </span>
            <span className="mt-0.5 block font-serif text-[18px] leading-tight text-fg sm:mt-1.5 sm:text-[20px]">
              Trigger
            </span>
          </div>
          <span className="block font-mono text-[9px] text-muted sm:mt-1">
            Event input
          </span>
        </div>

        <span className="mx-auto h-3 w-px shrink-0 bg-accent sm:mx-0 sm:h-px sm:w-6" />

        {/* AI node */}
        <div className="flex flex-1 items-baseline justify-between border border-accent bg-surface px-3 py-2.5 transition-transform duration-500 ease-out group-hover:translate-y-0.5 sm:block sm:px-3.5 sm:py-4">
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
              02
            </span>
            <span className="mt-0.5 block font-serif text-[18px] leading-tight italic text-fg sm:mt-1.5 sm:text-[20px]">
              AI Engine
            </span>
          </div>
          <span className="block font-mono text-[9px] text-muted sm:mt-1">
            Orchestration
          </span>
        </div>

        <span className="mx-auto h-3 w-px shrink-0 bg-accent sm:mx-0 sm:h-px sm:w-6" />

        {/* Queue node */}
        <div className="flex flex-1 items-baseline justify-between border border-border-strong bg-bg px-3 py-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:block sm:px-3.5 sm:py-4">
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-terracotta">
              03
            </span>
            <span className="mt-0.5 block font-serif text-[18px] leading-tight text-fg sm:mt-1.5 sm:text-[20px]">
              Queue
            </span>
          </div>
          <span className="block font-mono text-[9px] text-muted sm:mt-1">
            BullMQ job
          </span>
        </div>
      </div>
    </div>
  );
}

function RastramanthanSchematic() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between border border-border-token/70 bg-surface/35 p-3.5 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border-strong pb-2">
        <span className="font-serif text-[19px] leading-none text-fg sm:text-[24px]">
          Rastramanthan
        </span>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          EN · हि
        </span>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-12 gap-3 sm:gap-4">
        {/* Lead story block */}
        <div className="col-span-7 flex flex-col justify-between border-r border-border-token pr-3 sm:pr-4">
          <div>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-terracotta">
              Editorial Lead
            </span>
            <div className="mt-2 h-2.5 w-11/12 bg-fg/80 transition-all duration-500 group-hover:w-full" />
            <div className="mt-1.5 h-2.5 w-3/4 bg-fg/65" />
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full bg-border-strong" />
              <div className="h-1.5 w-10/12 bg-border-strong" />
              <div className="h-1.5 w-8/12 bg-border-token" />
            </div>
          </div>
          <span className="mt-3 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
            Rich-text · RBAC · SEO
          </span>
        </div>

        {/* Right dispatch list */}
        <div className="col-span-5 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="border-b border-border-token pb-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-accent">
                English
              </span>
              <div className="mt-1.5 h-1.5 w-full bg-fg/50" />
              <div className="mt-1 h-1.5 w-2/3 bg-border-strong" />
            </div>
            <div>
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-accent">
                हिन्दी
              </span>
              <div className="mt-1.5 h-1.5 w-5/6 bg-fg/50" />
              <div className="mt-1 h-1.5 w-1/2 bg-border-strong" />
            </div>
          </div>
          <span className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
            Sitemap Ready
          </span>
        </div>
      </div>
    </div>
  );
}

function SeekhSetuSchematic() {
  const days = ['01', '05', '10', '15', '20', '25', '30'];
  const heights = ['30%', '46%', '38%', '62%', '54%', '78%', '90%'];

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between border border-border-token/70 bg-surface/35 p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-terracotta">
            30-Day Structure
          </span>
          <p className="mt-1 font-serif text-[20px] leading-none italic text-fg sm:text-[23px]">
            Learn Today, Lead Tomorrow.
          </p>
        </div>
        <span className="border border-border-token bg-bg px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-fg-soft">
          Focus
        </span>
      </div>

      {/* Structural milestone cadence bars (conceptual roadmap, not data metrics) */}
      <div className="mt-4 flex flex-1 items-end gap-2 border-b border-border-strong pt-4 pb-0 sm:gap-3">
        {days.map((day, idx) => (
          <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <div
              className={`w-full transition-colors duration-300 ${
                idx === days.length - 1
                  ? 'bg-accent'
                  : idx >= 4
                    ? 'bg-accent/65'
                    : 'bg-border-strong group-hover:bg-accent/45'
              }`}
              style={{ height: heights[idx] }}
            />
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em] text-muted">
        <span>Day 01</span>
        <span className="hidden sm:inline">Roadmaps · Flashcards · MCQs</span>
        <span>Day 30</span>
      </div>
    </div>
  );
}
