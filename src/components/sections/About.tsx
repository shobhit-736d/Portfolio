import { personal } from '../../data/personal';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function About() {
  const { about } = personal;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-token py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={about.label}
          heading={about.heading}
          headingId="about-heading"
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: personal introduction & philosophy */}
          <div className="lg:col-span-7">
            <Reveal className="space-y-6">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'font-serif text-[clamp(1.55rem,2.6vw,2.05rem)] leading-[1.35] text-fg'
                      : 'max-w-[64ch] text-[15.5px] leading-[1.8] text-fg-soft md:text-[16px]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* What I care about */}
            <Reveal delay={0.1} className="mt-12 border-t border-border-token pt-10">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {about.careAboutTitle}
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {about.careAbout.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[15px] text-fg"
                  >
                    <span className="font-mono text-[11px] text-terracotta">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right column: minimal information panel */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <aside
              aria-label="Personal details"
              className="border border-border-token bg-surface/65 p-7 sm:p-9 lg:sticky lg:top-28"
            >
              <div className="flex items-center justify-between border-b border-border-token pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  Profile Index
                </span>
                <span className="font-mono text-[11px] text-terracotta">
                  {personal.initials}
                </span>
              </div>

              <dl className="divide-y divide-border-token">
                {about.infoPanel.map((item) => (
                  <div key={item.label} className="py-5 first:pt-6 last:pb-2">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-[23px] leading-snug text-fg">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
