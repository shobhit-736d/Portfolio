import type { ComponentType } from 'react';
import {
  Database,
  Gauge,
  Layout,
  Server,
  Store,
  Wrench,
} from 'lucide-react';
import { skillsData, type SkillIconKey } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<SkillIconKey, ComponentType<{ className?: string }>> = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  store: Store,
  gauge: Gauge,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-border-token bg-surface/35 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={skillsData.label}
          heading={skillsData.heading}
          headingId="expertise-heading"
          intro={skillsData.intro}
          align="split"
        />

        {/* Grouped editorial lists — zero fake bars or percentages */}
        <div className="divide-y divide-border-token border-t border-b border-border-token">
          {skillsData.groups.map((group, idx) => {
            const Icon = iconMap[group.icon];

            return (
              <Reveal key={group.id} delay={idx * 0.04}>
                <div className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-surface/45 md:grid-cols-12 md:items-start md:gap-8 md:px-3 md:py-9">
                  {/* Index & Category */}
                  <div className="flex items-start gap-4 md:col-span-4">
                    <span className="mt-1 font-mono text-[11px] text-terracotta">
                      {group.index}
                    </span>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className="h-4 w-4 text-muted transition-colors duration-200 group-hover:text-accent"
                          aria-hidden="true"
                        />
                        <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-fg">
                          {group.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-[30ch] text-[13.5px] leading-relaxed text-muted">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  {/* Editorial Skill List */}
                  <div className="md:col-span-8 md:pl-4">
                    <ul className="flex flex-wrap gap-x-8 gap-y-3 md:pt-1">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-2.5 text-[15px] text-fg-soft transition-colors duration-200 hover:text-fg"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-border-strong transition-colors duration-200 group-hover:bg-accent"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
