import { Reveal } from './Reveal';

interface SectionHeaderProps {
  label: string;
  heading: string;
  headingId?: string;
  intro?: string;
  className?: string;
  align?: 'left' | 'split';
}

function SectionLabel({ label }: { label: string }) {
  const slashIdx = label.indexOf('/');
  const number = slashIdx >= 0 ? label.slice(0, slashIdx).trim() : '';
  const title = slashIdx >= 0 ? label.slice(slashIdx + 1).trim() : label;

  return (
    <div className="flex items-center gap-2.5 font-mono text-[12px] font-normal tracking-[0.04em] text-muted">
      {number && <span className="font-medium text-terracotta">{number}</span>}
      {number && (
        <span className="text-border-strong" aria-hidden="true">
          /
        </span>
      )}
      <span>{title}</span>
    </div>
  );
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
      <Reveal className={`mb-14 md:mb-18 ${className}`}>
        <SectionLabel label={label} />
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <h2
            id={headingId}
            className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg sm:text-[clamp(2.8rem,4.5vw,4rem)] md:col-span-7"
          >
            {heading}
          </h2>
          <p className="max-w-md font-sans text-[16px] font-normal leading-[1.7] text-fg-soft md:col-span-5 md:justify-self-end md:text-right">
            {intro}
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className={`mb-14 md:mb-18 ${className}`}>
      <SectionLabel label={label} />
      <h2
        id={headingId}
        className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg sm:text-[clamp(2.8rem,4.5vw,4rem)]"
      >
        {heading}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl font-sans text-[16px] font-normal leading-[1.7] text-fg-soft md:text-[17px]">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
