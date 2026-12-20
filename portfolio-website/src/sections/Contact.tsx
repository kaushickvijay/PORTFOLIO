import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Github,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useToast } from '../components/Toast';
import { contactFormEndpoint, profile } from '../data/profile';

type FormValues = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'not-configured' | 'error';

const EMPTY_FORM: FormValues = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER: (keyof FormValues)[] = ['name', 'email', 'subject', 'message'];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please enter a subject (at least 3 characters).';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

export function Contact() {
  const showToast = useToast();
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const honeypot = useRef<HTMLInputElement>(null);

  const mailtoHref = useMemo(() => {
    const subject = values.subject.trim() || 'Hello Kaushick';
    const bodyParts = [values.message.trim(), '', `— ${values.name.trim() || 'Your name'}`];
    if (values.email.trim()) bodyParts.push(values.email.trim());
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyParts.join('\n'),
    )}`;
  }, [values]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as keyof FormValues;
    const value = event.target.value;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    if (status === 'error' || status === 'not-configured') setStatus('idle');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // Bot trap: a filled hidden field is silently ignored.
    if (honeypot.current?.value) return;

    if (!contactFormEndpoint) {
      setStatus('not-configured');
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const response = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          _subject: `Portfolio message: ${values.subject.trim()}`,
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setValues(EMPTY_FORM);
        setErrors({});
        return;
      }

      let detail = '';
      try {
        const data = (await response.json()) as { errors?: { message?: string }[]; error?: string };
        detail = data.errors?.[0]?.message ?? data.error ?? '';
      } catch {
        /* The service did not return JSON. Use the generic message below. */
      }
      setServerError(detail || 'The form service did not accept the message. Please try again or email me directly.');
      setStatus('error');
    } catch {
      setServerError('The message could not be sent because the network request failed. Please try again or email me directly.');
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast('Email address copied to clipboard.', 'success');
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  };

  const resetStatus = () => {
    setStatus('idle');
    setServerError('');
  };

  const fieldClass = (field: keyof FormValues) => `field ${errors[field] ? '!border-red-400/70' : ''}`;
  const describedBy = (field: keyof FormValues) => (errors[field] ? `contact-${field}-error` : undefined);

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* Info */}
          <div>
            <SectionHeading
              index="11"
              eyebrow="Contact"
              title={
                <>
                  Let&rsquo;s <span className="text-gradient">connect.</span>
                </>
              }
              description="Have an idea, a question or an opportunity to share? Send a message — I would be glad to hear from you."
            />

            <div className="mt-8 space-y-3">
              <Reveal>
                <div className="card-base flex items-center justify-between gap-3 p-4">
                  <a href={`mailto:${profile.email}`} className="group flex min-w-0 items-center gap-3.5">
                    <span className="icon-tile h-11 w-11 text-accent2 transition-colors group-hover:border-accent2/40">
                      <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-medium text-text transition-colors group-hover:text-accent2">
                        {profile.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line/10 bg-surface2/60 text-muted transition hover:border-accent/40 hover:text-text"
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-base card-hover group flex items-center justify-between gap-3 p-4"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="icon-tile h-11 w-11 text-accent2">
                      <span className="font-display text-sm font-bold">in</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-text group-hover:text-accent2">
                        Kaushick Vijay D
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent2"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>

              <Reveal delay={0.1}>
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-base card-hover group flex items-center justify-between gap-3 p-4"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="icon-tile h-11 w-11 text-accent2">
                        <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          GitHub
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium text-text group-hover:text-accent2">
                          {profile.githubUsername ? `@${profile.githubUsername}` : 'GitHub profile'}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent2"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="card-base flex items-center justify-between gap-3 border-dashed p-4">
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="icon-tile h-11 w-11 text-muted">
                        <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          GitHub
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-muted">
                          Link to be added later
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full border border-line/15 bg-surface2/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      Coming soon
                    </span>
                  </div>
                )}
              </Reveal>

              <Reveal delay={0.15}>
                <div className="card-base flex items-center gap-3.5 p-4">
                  <span className="icon-tile h-11 w-11 text-accent2">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Location
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-text">{profile.location}</span>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-6">
              <p className="flex items-center gap-2 text-xs leading-relaxed text-muted">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" aria-hidden="true" />
                Open to learning, collaboration, internships and tech conversations.
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.12}>
            <div className="card-base relative overflow-hidden p-6 sm:p-8">
              <div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-fuchsia-500 to-accent2"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3">
                <span className="icon-tile h-11 w-11 text-accent2">
                  <Send className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Send a message</h3>
                  <p className="mt-0.5 text-xs text-muted">All fields are required.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Simple bot trap, hidden from people and screen readers */}
                <input
                  ref={honeypot}
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={handleChange}
                      className={fieldClass('name')}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={describedBy('name')}
                      required
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      className={fieldClass('email')}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={describedBy('email')}
                      required
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to talk about?"
                    value={values.subject}
                    onChange={handleChange}
                    className={fieldClass('subject')}
                    aria-invalid={errors.subject ? 'true' : undefined}
                    aria-describedby={describedBy('subject')}
                    required
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about your idea, question or opportunity…"
                    value={values.message}
                    onChange={handleChange}
                    className={`${fieldClass('message')} min-h-[140px] resize-y`}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={describedBy('message')}
                    required
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status messages */}
                <div aria-live="polite">
                  {status === 'success' && (
                    <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500 dark:text-emerald-300" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-text">Message sent successfully.</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          Thank you for reaching out. I will reply as soon as I can.
                        </p>
                        <button type="button" onClick={resetStatus} className="btn btn-ghost btn-sm mt-3">
                          Send another message
                        </button>
                      </div>
                    </div>
                  )}

                  {status === 'not-configured' && (
                    <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-sky-500 dark:text-sky-300" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-text">The form is not connected yet.</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            Your message was not sent because the mail service is not set up. You can send it
                            directly to{' '}
                            <a href={`mailto:${profile.email}`} className="font-medium text-accent2 underline underline-offset-2">
                              {profile.email}
                            </a>{' '}
                            instead.
                          </p>
                          <a href={mailtoHref} className="btn btn-primary btn-sm mt-3">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            Email me directly
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4" role="alert">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500 dark:text-red-300" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-text">The message could not be sent.</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">{serverError}</p>
                          <a href={mailtoHref} className="btn btn-ghost btn-sm mt-3">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            Email me directly instead
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn btn-primary group" disabled={status === 'submitting'}>
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending message…
                      </>
                    ) : (
                      <>
                        <Send
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        Send message
                      </>
                    )}
                  </button>
                  <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted sm:max-w-[250px] sm:justify-end sm:text-right">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                    {contactFormEndpoint
                      ? 'Sent securely through Formspree. Your email is used only to reply.'
                      : 'Mail service not connected yet. Direct email always works.'}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
