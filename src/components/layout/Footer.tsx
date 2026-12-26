import { ArrowUp, Download } from 'lucide-react';
import { personal } from '../../data/personal';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-token bg-surface/50">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {/* Left */}
          <div>
            <p className="font-display text-[19px] font-semibold tracking-[-0.02em] text-fg">
              {personal.name}
            </p>
            <p className="mt-2 font-serif text-[22px] font-normal italic text-fg-soft">
              {personal.footerTagline}
            </p>
          </div>

          {/* Right */}
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {personal.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="editorial-link font-sans text-[14px] font-medium text-fg-soft transition-colors hover:text-fg"
              >
                {social.label}
              </a>
            ))}
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="editorial-link font-sans text-[14px] font-medium text-fg-soft transition-colors hover:text-fg"
            >
              <span>Resume</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border-token pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11.5px] text-muted">
            © {currentYear} {personal.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex w-fit cursor-pointer items-center gap-2 font-sans text-[13.5px] font-semibold text-fg-soft transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
