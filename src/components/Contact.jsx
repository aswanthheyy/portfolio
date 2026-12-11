import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: 'Entry-Level Cybersecurity / SOC Opportunity',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedField, setCopiedField] = useState('');
  const [ref, isVisible] = useReveal();

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard API may be unavailable outside secure origins
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(data.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Aswanth,\n\n${data.message}\n\nBest regards,\n${data.name}\n(${data.email})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-[#1F2028] bg-[#090A0D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect."
          subtitle="I'm actively exploring opportunities to begin my career in cybersecurity. Feel free to connect with me for opportunities, collaboration, or technical discussions."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid gap-8 lg:grid-cols-12`}
        >
          {/* Left: Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="dark-card-hover flex items-center justify-between gap-3 p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] text-red-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#71717A]">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="block truncate text-sm font-medium text-[#F5F5F7] transition-colors hover:text-red-300"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#1F2028] bg-[#060608] px-2.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-red-500/45 hover:text-white"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span className="text-red-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="dark-card-hover flex items-center justify-between gap-3 p-4 sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] font-mono text-xs font-semibold text-red-400">
                  in
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#71717A]">LinkedIn</p>
                  <p className="truncate text-sm font-medium text-[#F5F5F7]">
                    www.linkedin.com/in/aswanthp9645
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="dark-card-hover flex items-center justify-between gap-3 p-4 sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] text-red-400">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#71717A]">GitHub</p>
                  <p className="truncate text-sm font-medium text-[#F5F5F7]">
                    github.com/aswanthheyy
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="dark-card-hover flex items-center justify-between gap-3 p-4 sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] font-serif text-sm font-bold text-red-400">
                  M
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#71717A]">Medium</p>
                  <p className="truncate text-sm font-medium text-[#F5F5F7]">
                    medium.com/@a3wanth
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
            </a>

            <div className="dark-card flex items-center gap-3.5 p-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] text-[#A1A1AA]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[#71717A]">Location</p>
                <p className="text-sm font-medium text-[#F5F5F7]">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="dark-card p-6 sm:p-8 lg:col-span-7">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center space-y-4 py-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-red-500/30 bg-red-600/12 text-red-400">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#FAFAFA]">
                  Message Ready to Send
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Thank you, <span className="font-medium text-[#FAFAFA]">{submittedData.name}</span>. Your message passed validation. Click below to open it in your email client addressed to{' '}
                  <span className="text-red-300">{PERSONAL_INFO.email}</span>.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildMailtoHref(submittedData)}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="rounded-lg border border-[#2E2F3A] bg-[#060608] px-4 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                    >
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-lg border bg-[#060608] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#1F2028] focus:border-red-500/70'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                    >
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-lg border bg-[#060608] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#1F2028] focus:border-red-500/70'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#1F2028] bg-[#060608] px-3.5 py-2.5 text-sm text-[#F5F5F7] transition-colors focus:border-red-500/70 focus:outline-none"
                  >
                    <option value="Entry-Level Cybersecurity / SOC Opportunity">
                      Entry-Level Cybersecurity / SOC Opportunity
                    </option>
                    <option value="Penetration Testing / InfoSec Internship">
                      Penetration Testing / InfoSec Internship
                    </option>
                    <option value="Technical Discussion / Lab Collaboration">
                      Technical Discussion / Lab Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share opportunity details or a technical note..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full resize-y rounded-lg border bg-[#060608] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-[#1F2028] focus:border-red-500/70'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[#71717A]">
                    Validates locally and opens a pre-filled email draft.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
