import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { SITE_INFO, type RoutePath } from '../data/siteData';
import { Eyebrow, PageBanner, Reveal } from '../components/Common';
import { WhatsAppIcon } from '../components/Icons';

const cleanIndianPhone = (raw: string) => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const isValidIndianMobile = (raw: string) =>
  /^[6-9]\d{9}$/.test(cleanIndianPhone(raw));
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export function ContactPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Admissions & Batch Timings');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyResult, setReadyResult] = useState<{
    url: string;
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!isValidIndianMobile(phone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please write a brief message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReadyResult(null);
      return;
    }

    const formatted = [
      '*New Enquiry — Cube Tutorials Website*',
      `*Name:* ${name.trim()}`,
      `*Mobile:* +91 ${cleanIndianPhone(phone)}`,
      `*Email:* ${email.trim()}`,
      `*Topic:* ${topic}`,
      `*Message:* ${message.trim()}`,
    ].join('\n');

    setErrors({});
    setCopied(false);
    setReadyResult({
      url: `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(formatted)}`,
      text: formatted,
    });
  };

  const handleCopy = async () => {
    if (!readyResult) return;
    try {
      await navigator.clipboard.writeText(readyResult.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageBanner
        currentPage="Contact Us"
        title="Contact Cube Tutorials"
        subtitle="Visit our South Bopal campus, call us directly, or send an enquiry via WhatsApp."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Institute Details */}
          <Reveal>
            <Eyebrow>Institute Details</Eyebrow>
            <h2 className="text-navy text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight mb-6">
              We&apos;re Happy to Help Parents &amp; Students
            </h2>

            <div className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 mb-6">
              <ul className="space-y-3.5 text-[0.95rem]">
                <li className="flex items-start gap-3">
                  <Building2 className="w-4.5 h-4.5 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy">Institute:</strong>{' '}
                    {SITE_INFO.name}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy">Address:</strong>{' '}
                    {SITE_INFO.fullAddress}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4.5 h-4.5 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy">Phone:</strong>{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-navy font-semibold hover:underline tabular-nums"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <WhatsAppIcon className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-navy">WhatsApp:</strong>{' '}
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy font-semibold hover:underline tabular-nums"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4.5 h-4.5 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy">Email:</strong>{' '}
                    <a
                      href={SITE_INFO.emailHref}
                      className="text-navy font-semibold hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4.5 h-4.5 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy">Opening Hours:</strong>{' '}
                    {SITE_INFO.hoursFull}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 mb-7">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center gap-2 border border-subtle bg-white hover:border-navy text-navy font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={SITE_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-subtle bg-white hover:border-navy text-navy font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>

            <div className="bg-light-blue border border-slate-300/80 rounded-[18px] p-6">
              <h3 className="text-[1.1rem] font-bold text-navy mb-1.5">
                Looking to attend a trial lecture?
              </h3>
              <p className="text-muted text-[0.92rem] mb-4">
                Use our dedicated demo booking form to choose your class,
                course, preferred subject, and date.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/demo-class')}
                className="inline-flex items-center gap-2 bg-orange hover:bg-orange-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Request a Free Demo Class
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal className="bg-white rounded-[24px] p-7 md:p-9 shadow-[var(--shadow-elevated)] border border-subtle">
            <h3 className="text-[1.45rem] font-bold text-navy mb-1.5">
              Send Us a Message
            </h3>
            <p className="text-muted text-[0.92rem] mb-6">
              Have a question about batches, timings, or fees? Fill this out to
              prepare an instant WhatsApp enquiry.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="contactName"
                  className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Your Full Name <span className="text-orange">*</span>
                </label>
                <input
                  id="contactName"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError('name');
                  }}
                  placeholder="e.g. Rajesh Patel"
                  className={`w-full px-3.5 py-3 rounded-lg border text-[0.95rem] bg-page focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors ${
                    errors.name
                      ? 'border-red-600 bg-red-50'
                      : 'border-subtle focus:border-navy'
                  }`}
                />
                {errors.name && (
                  <p className="text-[0.8rem] text-red-600 mt-1">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contactPhone"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Mobile Number <span className="text-orange">*</span>
                  </label>
                  <input
                    id="contactPhone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError('phone');
                    }}
                    placeholder="10-digit mobile number"
                    className={`w-full px-3.5 py-3 rounded-lg border text-[0.95rem] bg-page focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors ${
                      errors.phone
                        ? 'border-red-600 bg-red-50'
                        : 'border-subtle focus:border-navy'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactEmail"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Email Address <span className="text-orange">*</span>
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-3 rounded-lg border text-[0.95rem] bg-page focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors ${
                      errors.email
                        ? 'border-red-600 bg-red-50'
                        : 'border-subtle focus:border-navy'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contactSubject"
                  className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Enquiry Topic
                </label>
                <select
                  id="contactSubject"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg border border-subtle text-[0.95rem] bg-page focus:bg-white focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors"
                >
                  <option value="Admissions & Batch Timings">
                    Admissions &amp; Batch Timings
                  </option>
                  <option value="Fee Structure Enquiry">
                    Fee Structure Enquiry
                  </option>
                  <option value="Free Demo Class">Free Demo Class</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contactMessage"
                  className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Message <span className="text-orange">*</span>
                </label>
                <textarea
                  id="contactMessage"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError('message');
                  }}
                  placeholder="Write your question or student class details..."
                  className={`w-full px-3.5 py-3 rounded-lg border text-[0.95rem] bg-page focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors ${
                    errors.message
                      ? 'border-red-600 bg-red-50'
                      : 'border-subtle focus:border-navy'
                  }`}
                />
                {errors.message && (
                  <p className="text-[0.8rem] text-red-600 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-orange hover:bg-orange-hover text-white font-semibold py-3.5 px-6 rounded-lg shadow-[var(--shadow-orange)] transition-all hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <WhatsAppIcon className="w-5 h-5" />
                Prepare WhatsApp Enquiry
              </button>
            </form>

            {readyResult && (
              <div
                aria-live="polite"
                className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[0.92rem]"
              >
                <strong className="block mb-1">
                  Enquiry Formatted for WhatsApp
                </strong>
                <p className="text-emerald-800 text-[0.88rem] mb-3">
                  Your message is ready to send to Cube Tutorials (
                  {SITE_INFO.phoneDisplay}). Enquiries are not stored on a
                  server until sent via WhatsApp or phone.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={readyResult.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 bg-white border border-emerald-300 text-emerald-900 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        {/* Full-Width Map */}
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 mt-14">
          <iframe
            title="Cube Tutorials South Bopal Google Map"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[400px] border-0 rounded-[18px] shadow-[var(--shadow-card)] bg-light-blue"
          />
        </div>
      </section>
    </div>
  );
}
