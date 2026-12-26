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
              {about.paragraphs.map((paragraph, index) =>
                index === 0 ? (
                  <p
                    key={index}
                    className="font-sans text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium leading-[1.52] tracking-[-0.015em] text-fg"
                  >
                    I&apos;m{' '}
                    <span className="font-semibold text-fg">Shobhit Yadav</span>,
                    a{' '}
                    <span className="font-semibold text-accent">
                      Full Stack Developer
                    </span>{' '}
                    who enjoys turning ideas into practical, well-crafted digital
                    products.
                  </p>
                ) : (
                  <p
                    key={index}
                    className="max-w-[64ch] font-sans text-[16px] font-normal leading-[1.75] text-fg-soft md:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ),
              )}
            </Reveal>

            {/* What I care about */}
            <Reveal delay={0.1} className="mt-12 border-t border-border-token pt-10">
              <h3 className="font-sans text-[15px] font-semibold tracking-[-0.01em] text-fg">
                {about.careAboutTitle}
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {about.careAbout.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 font-sans text-[15.5px] font-normal text-fg-soft"
                  >
                    <span className="font-mono text-[11.5px] font-medium text-terracotta">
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
                <span className="font-sans text-[13px] font-semibold text-fg">
                  Quick Profile
                </span>
                <span className="font-mono text-[11.5px] font-medium text-terracotta">
                  {personal.initials}
                </span>
              </div>

              <dl className="divide-y divide-border-token">
                {about.infoPanel.map((item) => (
                  <div key={item.label} className="py-5 first:pt-6 last:pb-2">
                    <dt className="font-mono text-[11.5px] font-normal text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-[19px] font-semibold leading-snug tracking-[-0.015em] text-fg sm:text-[20px]">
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
