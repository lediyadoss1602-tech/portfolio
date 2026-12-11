import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  MapPin,
  Linkedin,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenSocialNotice: (platform: 'linkedin' | 'github') => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 2 || subject.length > 140) {
    errors.subject = 'Please enter a brief subject.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export default function ContactSection({ onOpenSocialNotice }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    id: string;
    receivedAt: string;
    subject: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        error?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.error ?? 'Could not submit your inquiry right now. Please email directly.'
        );
        return;
      }

      setSubmittedInfo({
        id: data.id ?? '',
        receivedAt: data.receivedAt ?? new Date().toISOString(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setServerError(
        'Network error reaching the server. You can send an email directly to lediyadoss1602@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = submittedInfo
    ? `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
        submittedInfo.subject
      )}&body=${encodeURIComponent(submittedInfo.message)}`
    : `mailto:${PORTFOLIO_PROFILE.email}`;

  return (
    <section
      id="contact"
      className="bg-slate-50 py-16 sm:py-20 dark:bg-[#0B132B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-300">Contact Me</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Open to internships, hackathons, and student collaborations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101B38]">
              <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </div>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="mt-2 block break-all font-medium text-slate-900 hover:text-violet-700 dark:text-white dark:hover:text-violet-300"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101B38]">
              <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Location</span>
              </div>
              <p className="mt-2 font-medium text-slate-900 dark:text-white">
                {PORTFOLIO_PROFILE.location}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Studying in Chennai · Available for remote and on-site opportunities
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101B38]">
              <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </div>
              <p className="mt-2 font-medium text-slate-900 dark:text-white">
                {PORTFOLIO_PROFILE.linkedInName}
              </p>
              <button
                type="button"
                onClick={() => onOpenSocialNotice('linkedin')}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 hover:underline dark:text-violet-300"
              >
                <span>View LinkedIn Profile Details</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Validated Server-Connected Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#101B38]"
          >
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              All fields are validated and saved directly to the portfolio server.
            </p>

            {submittedInfo && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Inquiry saved on portfolio server</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">
                      Reference ID:{' '}
                      <span className="font-mono">{submittedInfo.id.slice(0, 8)}</span>. You can
                      also open your email client to send a direct copy to{' '}
                      {PORTFOLIO_PROFILE.email}.
                    </p>
                    <a
                      href={mailtoHref}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4"
                    >
                      <span>Open in Email App</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#091128] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#091128] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Internship opportunity, hackathon team, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#091128] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#091128] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="text-xs font-medium text-slate-600 hover:text-violet-700 hover:underline dark:text-slate-300 dark:hover:text-violet-300"
                >
                  Or email directly
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
