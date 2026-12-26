import { Reveal } from './Reveal';

interface SectionHeaderProps {
  label: string;
  heading: string;
  headingId?: string;
  intro?: string;
  className?: string;
  align?: 'left' | 'split';
}

export function SectionHeader({
  label,
  heading,
  headingId,
  intro,
  className = '',
  align = 'left',
}: SectionHeaderProps) {
  if (align === 'split' && intro) {
    return (
      <Reveal className={`mb-14 md:mb-20 ${className}`}>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="inline-block h-px w-6 bg-terracotta" aria-hidden="true" />
          <span>{label}</span>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <h2
            id={headingId}
            className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] text-fg md:col-span-7"
          >
            {heading}
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-fg-soft md:col-span-5 md:justify-self-end md:text-right">
            {intro}
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className={`mb-14 md:mb-20 ${className}`}>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="inline-block h-px w-6 bg-terracotta" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2
        id={headingId}
        className="mt-5 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] text-fg"
      >
        {heading}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-fg-soft md:text-base">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
