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
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      <span className="text-terracotta">PROJECT {project.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.1rem)] leading-[1.06] text-fg">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer text-left transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {project.title}
                      </button>
                    </h3>

                    {project.tagline && (
                      <p className="mt-1.5 font-serif text-[19px] italic text-accent">
                        {project.tagline}
                      </p>
                    )}

                    <p className="mt-4 text-[15.5px] leading-[1.75] text-fg-soft">
                      {project.description}
                    </p>

                    <div className="mt-5 border-l-2 border-terracotta/70 pl-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        Key Contribution
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-fg-soft">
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
                        className="editorial-link cursor-pointer font-mono text-[11px] uppercase tracking-[0.15em] text-fg transition-colors hover:text-accent"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Details</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link group/live font-mono text-[11px] uppercase tracking-[0.15em] text-accent transition-colors hover:text-fg"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono text-[11px] uppercase tracking-[0.15em] text-fg-soft transition-colors hover:text-fg"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {!project.liveUrl && !project.githubUrl && (
                        <a
                          href="#contact"
                          className="editorial-link font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-accent"
                        >
                          <span>Request Walkthrough</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
