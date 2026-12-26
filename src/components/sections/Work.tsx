import { useState } from 'react';
import { ArrowUpRight, Github, Plus } from 'lucide-react';
import { projectsData, type ProjectItem } from '../../data/projects';
import { ProjectDetailModal } from '../ui/ProjectDetailModal';
import { ProjectPreview } from '../ui/ProjectPreview';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Tag } from '../ui/Tag';

export function Work() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border-token py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={projectsData.label}
          heading={projectsData.heading}
          headingId="work-heading"
          intro={projectsData.intro}
          align="split"
        />

        <div className="divide-y divide-border-token border-t border-b border-border-token">
          {projectsData.items.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <Reveal key={project.id} className="py-14 md:py-20 lg:py-24">
                <article className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Editorial Preview */}
                  <div
                    className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      aria-label={`View case study details for ${project.title}`}
                    >
                      <ProjectPreview project={project} />
                    </button>
                  </div>

                  {/* Narrative Copy */}
                  <div
                    className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex items-center gap-2.5 font-mono text-[12px] text-muted">
                      <span className="font-medium text-terracotta">
                        {project.number}
                      </span>
                      <span className="text-border-strong" aria-hidden="true">
                        /
                      </span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3.5 font-display text-[clamp(2.15rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg sm:text-[clamp(2.4rem,3.4vw,3rem)]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer text-left transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {project.title}
                      </button>
                    </h3>

                    {project.tagline && (
                      <p className="mt-2 font-serif text-[22px] font-normal italic text-accent">
                        {project.tagline}
                      </p>
                    )}

                    <p className="mt-4 font-sans text-[16px] font-normal leading-[1.7] text-fg-soft">
                      {project.description}
                    </p>

                    <div className="mt-5 border-l-2 border-terracotta/80 pl-4">
                      <p className="font-sans text-[12.5px] font-semibold text-fg">
                        Key contribution
                      </p>
                      <p className="mt-1 font-sans text-[14.5px] font-normal leading-[1.68] text-fg-soft">
                        {project.contribution}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 7).map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                      {project.stack.length > 7 && (
                        <Tag variant="subtle">{`+${project.stack.length - 7} more`}</Tag>
                      )}
                    </div>

                    {/* Links & Case study action */}
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-token pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="editorial-link cursor-pointer font-sans text-[14px] font-semibold text-fg transition-colors hover:text-accent"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>View Details</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link group/live font-sans text-[14px] font-semibold text-accent transition-colors hover:text-fg"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-sans text-[14px] font-medium text-fg-soft transition-colors hover:text-fg"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {!project.liveUrl && !project.githubUrl && (
                        <a
                          href="#contact"
                          className="editorial-link font-sans text-[14px] font-medium text-muted transition-colors hover:text-accent"
                        >
                          <span>Request Walkthrough</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
