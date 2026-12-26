import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { EDITORIAL_EASE } from '../../lib/motion';
import { ProjectPreview } from './ProjectPreview';
import { Tag } from './Tag';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-fg/45 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain border border-border-strong bg-bg shadow-xl"
          >
            {/* Sticky header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-token bg-bg/95 px-6 py-4 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-2.5 font-mono text-[12px] text-muted">
                <span className="font-medium text-terracotta">{project.number}</span>
                <span className="text-border-strong" aria-hidden="true">/</span>
                <span>{project.category}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-border-token text-fg-soft transition-colors hover:border-fg hover:bg-surface hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <h3
                id="project-modal-title"
                className="font-display text-[clamp(2.2rem,4.5vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg"
              >
                {project.title}
              </h3>

              {project.tagline && (
                <p className="mt-2 font-serif text-[22px] font-normal italic text-accent">
                  {project.tagline}
                </p>
              )}

              <p className="mt-5 font-sans text-[16px] font-normal leading-[1.7] text-fg-soft">
                {project.description}
              </p>

              <div className="mt-7">
                <ProjectPreview project={project} className="group" />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-token pt-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <h4 className="font-sans text-[14px] font-semibold text-fg">
                    Key highlights
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 font-sans text-[15px] font-normal leading-relaxed text-fg-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta/85"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-6">
                  <h4 className="font-sans text-[14px] font-semibold text-fg">
                    Contribution
                  </h4>
                  <p className="mt-3 font-sans text-[15px] font-normal leading-[1.7] text-fg-soft">
                    {project.contribution}
                  </p>

                  <h4 className="mt-7 font-sans text-[14px] font-semibold text-fg">
                    Technology stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-token pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[3px] border border-accent bg-accent px-5 py-2.5 font-sans text-[14px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[3px] border border-border-strong px-5 py-2.5 font-sans text-[14px] font-semibold text-fg transition-colors hover:border-fg hover:bg-surface"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}

                  {!project.liveUrl && !project.githubUrl && (
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 rounded-[3px] border border-accent bg-accent px-5 py-2.5 font-sans text-[14px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                    >
                      <span>Request Walkthrough</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer font-sans text-[14px] font-semibold text-fg-soft editorial-underline"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
