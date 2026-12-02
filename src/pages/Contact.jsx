import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/projects';
import Reveal from '../components/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: 'Architectural Design',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20 lg:px-20">
      <Reveal>
        <div className="max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
            Direct Inquiries
          </span>
          <h1 className="mt-2 font-serif text-[38px] md:text-[52px] font-semibold leading-[1.1] text-text-primary">
            Let&apos;s Design Together
          </h1>
          <p className="mt-4 text-[15px] md:text-base leading-[1.6] text-text-secondary">
            Available for architectural studio positions, freelance residential and commercial
            design, interior fit-outs, and 3D visualization commissions.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct Contact Cards & Social Handles */}
        <Reveal className="lg:col-span-5 space-y-5">
          <a
            href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
            className="flex items-center gap-4 rounded-xl border border-border-subtle bg-bg-surface p-5 transition-colors hover:border-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-bg-surface-alt text-accent-gold">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
                Phone
              </p>
              <p className="mt-0.5 text-base font-semibold text-text-primary">{PROFILE.phone}</p>
            </div>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-4 rounded-xl border border-border-subtle bg-bg-surface p-5 transition-colors hover:border-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-bg-surface-alt text-accent-gold">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
                Email
              </p>
              <p className="mt-0.5 truncate text-base font-semibold text-text-primary">
                {PROFILE.email}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-4 rounded-xl border border-border-subtle bg-bg-surface p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-bg-surface-alt text-accent-gold">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
                Location
              </p>
              <p className="mt-0.5 text-base font-semibold text-text-primary">
                Arba Minch &amp; Adama, {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-bg-surface p-6">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
              Social Channels
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.handle}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                >
                  <span>
                    {s.label} — <strong className="font-semibold">{s.handle}</strong>
                  </span>
                  <ExternalLink className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: Validated Project Inquiry Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:p-8 lg:p-10"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-text-primary">
              Project Inquiry Form
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Share your project scope, timeline, or studio opportunity below.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-accent-gold/50 bg-bg-surface-alt p-4 text-sm text-text-primary"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-gold" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Thank you! Your inquiry has been recorded.</p>
                  <p className="mt-1 text-text-secondary">
                    For immediate response, you may also reach {PROFILE.name} directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-accent-gold underline"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-text-primary"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold/30"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-text-primary"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold/30"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-type"
                className="block text-sm font-medium text-text-primary"
              >
                Project Type
              </label>
              <select
                id="contact-type"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold/30"
              >
                <option value="Architectural Design">Architectural Design</option>
                <option value="Interior Design & Fit-Out">Interior Design &amp; Fit-Out</option>
                <option value="3D Modeling & Lumion Visualization">
                  3D Modeling &amp; Lumion Visualization
                </option>
                <option value="Studio Recruitment / Collaboration">
                  Studio Recruitment / Collaboration
                </option>
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-text-primary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the site, program, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold/30"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-accent-gold px-7 py-3.5 text-sm font-semibold text-white dark:text-[#121212] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-gold-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Inquiry</span>
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
