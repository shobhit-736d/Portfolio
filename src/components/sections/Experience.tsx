import { MapPin } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Tag } from '../ui/Tag';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-token bg-surface/35 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={experienceData.label}
          heading={experienceData.heading}
          headingId="experience-heading"
        />

        {/* Refined vertical career timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical hairline */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-px bg-border-strong sm:left-[7px]"
          />

          <ol className="space-y-14 md:space-y-20">
            {experienceData.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <li className="group relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                  {/* Timeline marker dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-6 h-[11px] w-[11px] rounded-full border-2 border-accent bg-bg transition-colors duration-200 group-hover:bg-accent sm:-left-10 sm:h-[15px] sm:w-[15px]"
                  />

                  {/* Left meta column */}
                  <div className="lg:col-span-4">
                    <span className="font-mono text-[11.5px] font-medium text-terracotta">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-fg">
                      {item.company}
                    </h3>
                    <p className="mt-1.5 font-sans text-[15px] font-semibold text-accent">
                      {item.role}
                    </p>

                    <div className="mt-4 flex flex-col gap-1.5 font-sans text-[14px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                      {item.period && (
                        <span className="font-mono text-[11.5px]">
                          {item.period}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right detail column */}
                  <div className="border-t border-border-token pt-6 lg:col-span-8 lg:border-t-0 lg:pt-1">
                    <p className="max-w-[65ch] font-sans text-[16px] font-medium leading-[1.7] text-fg md:text-[17px]">
                      {item.summary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 font-sans text-[15.5px] font-normal leading-[1.7] text-fg-soft md:text-[16px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[11px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta/85"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
