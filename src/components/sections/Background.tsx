import { Award, GraduationCap } from 'lucide-react';
import { backgroundData } from '../../data/education';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="border-b border-border-token py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={backgroundData.label}
          heading={backgroundData.heading}
          headingId="background-heading"
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Compact Education Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-2.5 font-sans text-[14px] font-semibold text-fg">
              <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{backgroundData.educationTitle}</span>
            </div>

            <div className="relative pl-6 sm:pl-8">
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[4px] w-px bg-border-strong"
              />

              <ol className="space-y-10">
                {backgroundData.education.map((edu, idx) => (
                  <Reveal key={edu.id} delay={idx * 0.06}>
                    <li className="group relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-2 -left-6 h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg transition-colors duration-200 group-hover:bg-accent sm:-left-8"
                      />
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-muted">
                        <span className="font-medium text-terracotta">
                          {edu.period}
                        </span>
                        {edu.status && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-sans text-[12px] font-semibold text-accent">
                              {edu.status}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-[24px]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 font-sans text-[15.5px] font-normal text-fg-soft">
                        {edu.institution}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          {/* Achievement Column */}
          <div className="lg:col-span-5">
            <div className="mb-8 flex items-center gap-2.5 font-sans text-[14px] font-semibold text-fg">
              <Award className="h-4 w-4 text-terracotta" aria-hidden="true" />
              <span>{backgroundData.achievementsTitle}</span>
            </div>

            <div className="space-y-6">
              {backgroundData.achievements.map((achievement) => (
                <Reveal key={achievement.id} delay={0.1}>
                  <article className="border border-border-token bg-surface/65 p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-2 border-b border-border-token pb-3 font-mono text-[11.5px] text-muted">
                      <span>{achievement.issuer}</span>
                      <span className="font-medium text-terracotta">
                        {achievement.date}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-fg sm:text-[24px]">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 font-sans text-[15.5px] font-normal leading-[1.7] text-fg-soft">
                      {achievement.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
