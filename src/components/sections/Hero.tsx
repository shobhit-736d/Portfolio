import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { personal } from '../../data/personal';
import { EDITORIAL_EASE } from '../../lib/motion';
import { LinkButton } from '../ui/Button';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-border-token"
    >
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <p className="flex items-center gap-2.5 font-sans text-[14px] font-medium text-fg-soft">
                <span
                  className="inline-block h-px w-6 bg-terracotta"
                  aria-hidden="true"
                />
                <span>
                  {personal.introLabel}{' '}
                  <strong className="font-semibold text-fg">{personal.name}</strong>
                </span>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-accent">Full Stack Developer</span>
              </p>

              {personal.availability.show && personal.availability.label && (
                <span className="inline-flex items-center gap-2 border-l border-border-token pl-3 font-mono text-[11.5px] text-fg-soft">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      personal.availability.active
                        ? 'bg-accent'
                        : 'bg-muted/70'
                    }`}
                  />
                  <span>{personal.availability.label}</span>
                </span>
              )}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mt-6 font-display text-[clamp(2.55rem,6vw,5.5rem)] font-semibold leading-[1.03] tracking-[-0.032em] text-fg sm:text-[clamp(3.5rem,6vw,5.5rem)]"
            >
              {personal.heroHeadline}{' '}
              <em className="font-serif font-normal italic tracking-[-0.01em] text-accent">
                {personal.heroHeadlineItalic}
              </em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-[58ch] font-sans text-[16px] font-normal leading-[1.7] text-fg-soft sm:text-[17px] md:text-[18px]"
            >
              I&apos;m a{' '}
              <span className="font-semibold text-fg">Full Stack Developer</span>{' '}
              focused on building responsive web applications, scalable backend
              systems and meaningful digital experiences.
            </motion.p>

            {/* Compact specialization line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[12px] tracking-[0.01em] text-muted"
              aria-label="Primary specialization"
            >
              {personal.specialization.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span
                    className={
                      idx === 0 ? 'font-medium text-accent' : 'text-fg-soft'
                    }
                  >
                    {item}
                  </span>
                  {idx < personal.specialization.length - 1 && (
                    <span className="text-terracotta/80" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <LinkButton href="#work" variant="primary">
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>

              <LinkButton href="#contact" variant="secondary">
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="editorial-link ml-1 inline-flex items-center gap-2 py-2 font-sans text-[14px] font-semibold text-fg-soft transition-colors hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </motion.div>
          </div>

          {/* Right typographic portrait composition (or real photo if provided) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
            className="mx-auto w-full max-w-[340px] lg:col-span-4 lg:ml-auto lg:max-w-[360px]"
          >
            {personal.portraitUrl ? (
              <figure className="group overflow-hidden border border-border-token bg-surface/80 p-2.5 transition-colors duration-300 hover:border-border-strong">
                <div className="aspect-[4/5] overflow-hidden border border-border-token/80 bg-surface">
                  <img
                    src={personal.portraitUrl}
                    alt={personal.portraitAlt}
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-2.5 pb-0.5 font-mono text-[11px] text-muted">
                  <span className="font-medium text-fg-soft">{personal.name}</span>
                  <span>{personal.location}</span>
                </figcaption>
              </figure>
            ) : (
              <figure
                aria-label="Typographic monogram portrait of Shobhit Yadav"
                className="relative border border-border-token bg-surface/80 p-3"
              >
                <div className="relative flex aspect-[4/5] flex-col justify-between border border-border-token bg-bg p-6 sm:p-7">
                  {/* Top register metadata */}
                  <div className="flex items-start justify-between border-b border-border-token pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      PORTFOLIO
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                      ED. {new Date().getFullYear()}
                    </span>
                  </div>

                  {/* Subtle architectural crosshair + serif SY monogram */}
                  <div className="relative flex flex-1 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-token/60"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-border-token/60"
                    />
                    <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-border-strong bg-bg sm:h-40 sm:w-40">
                      <span className="font-serif text-[clamp(4.25rem,8vw,5.5rem)] leading-none italic tracking-[-0.06em] text-fg select-none">
                        {personal.initials}
                      </span>
                    </div>
                  </div>

                  {/* Bottom register metadata */}
                  <div className="flex items-end justify-between border-t border-border-token pt-3">
                    <div>
                      <p className="font-serif text-[19px] leading-tight text-fg">
                        {personal.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Full Stack Developer
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mb-1 inline-block h-2 w-2 rounded-full bg-accent"
                    />
                  </div>
                </div>
                <figcaption className="flex items-center justify-between pt-2.5 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span>Uttar Pradesh, IN</span>
                  <span>MERN Stack</span>
                </figcaption>
              </figure>
            )}
          </motion.div>
        </div>
      </div>

      {/* Discipline strip below hero */}
      <div className="border-t border-border-token bg-surface/55">
        <div className="mx-auto max-w-[1280px] px-5 py-4 sm:px-8 lg:px-12">
          <ul
            aria-label="Core disciplines"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-between"
          >
            {personal.tickerStrip.map((label, idx) => (
              <li
                key={label}
                className="flex items-center gap-4 font-sans text-[12.5px] font-medium tracking-[0.01em] text-fg-soft sm:text-[13px]"
              >
                <span>{label}</span>
                {idx < personal.tickerStrip.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden text-terracotta md:inline"
                  >
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
