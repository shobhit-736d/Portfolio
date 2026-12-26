import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { personal } from '../../data/personal';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../lib/validation';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

function resolveContactEndpoint(recipientEmail: string): {
  url: string;
  isFormSubmit: boolean;
} {
  const custom = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  if (custom) {
    return {
      url:
        custom.startsWith('http://') || custom.startsWith('https://')
          ? custom
          : `https://formspree.io/f/${custom}`,
      isFormSubmit: false,
    };
  }
  return {
    url: `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
    isFormSubmit: true,
  };
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [serverError, setServerError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const endpoint = resolveContactEndpoint(personal.email);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState !== 'idle' && submitState !== 'submitting') {
      setSubmitState('idle');
      setServerError('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS origins; link remains clickable
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot check — silently ignore automated bot submissions
    if (values.website.trim() !== '') {
      setSubmitState('sent');
      setValues(INITIAL_VALUES);
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('idle');
      return;
    }

    setErrors({});
    setServerError('');
    setSubmitState('submitting');

    try {
      const payload = endpoint.isFormSubmit
        ? {
            name: values.name.trim(),
            email: values.email.trim(),
            _replyto: values.email.trim(),
            _subject: `[Portfolio] ${values.subject.trim()}`,
            subject: values.subject.trim(),
            message: values.message.trim(),
            _template: 'table',
            _captcha: 'false',
          }
        : {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          };

      const response = await fetch(endpoint.url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      if (
        !response.ok ||
        (data && data.success !== undefined && data.success !== true && data.success !== 'true')
      ) {
        throw new Error(data?.message || 'Unable to send message right now.');
      }

      setSubmitState('sent');
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitState('error');
      setServerError(
        `Something went wrong while sending your message. Please try again or email me directly at ${personal.email}.`,
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={personal.contact.label}
          heading={personal.contact.heading}
          headingId="contact-heading"
          intro={personal.contact.description}
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="divide-y divide-border-token border-t border-b border-border-token">
              {/* Email */}
              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="inline-flex items-center gap-2.5 font-serif text-[23px] text-fg transition-colors hover:text-accent sm:text-[26px]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <span className="break-all">{personal.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-border-token px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-soft transition-colors hover:border-border-strong hover:bg-surface hover:text-fg"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Phone
                </p>
                <a
                  href={personal.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 font-serif text-[23px] text-fg transition-colors hover:text-accent sm:text-[26px]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>{personal.phone}</span>
                </a>
              </div>

              {/* Social Profiles */}
              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Elsewhere
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  {personal.socials
                    .filter((s) => s.external)
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border border-border-token bg-surface/40 px-4 py-3 text-[14.5px] text-fg transition-colors hover:border-border-strong hover:bg-surface"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-border-token bg-surface/45 p-6 sm:p-9 lg:p-10"
            >
              {/* Honeypot spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    Name <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`mt-2 min-h-[48px] w-full rounded-[2px] border bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${
                      errors.name ? 'border-terracotta' : 'border-border-token'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-terracotta"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    Email <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 min-h-[48px] w-full rounded-[2px] border bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${
                      errors.email ? 'border-terracotta' : 'border-border-token'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] text-terracotta"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                >
                  Subject <span className="text-terracotta">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Project inquiry, collaboration or opportunity"
                  className={`mt-2 min-h-[48px] w-full rounded-[2px] border bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${
                    errors.subject ? 'border-terracotta' : 'border-border-token'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-[12.5px] text-terracotta"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                >
                  Message <span className="text-terracotta">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Tell me a little about what you're building or how I can help."
                  className={`mt-2 w-full resize-y rounded-[2px] border bg-bg px-4 py-3 text-[15px] leading-relaxed text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${
                    errors.message ? 'border-terracotta' : 'border-border-token'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-[12.5px] text-terracotta"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback states */}
              {submitState === 'sent' && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-2.5 border border-accent/40 bg-accent/10 px-4 py-3 text-[14px] text-fg"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Thank you for reaching out. Your message has been sent and
                    I&apos;ll get back to you soon.
                  </span>
                </div>
              )}

              {submitState === 'error' && serverError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 border border-terracotta/50 bg-terracotta/10 px-4 py-3 text-[14px] text-fg"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitState === 'submitting'}
                  className="min-h-[48px] cursor-pointer"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>

                <span className="font-mono text-[11px] tracking-[0.04em] text-muted">
                  Direct to {personal.email}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
