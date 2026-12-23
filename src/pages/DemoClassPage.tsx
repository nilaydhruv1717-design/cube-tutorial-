import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Phone } from 'lucide-react';
import { SITE_INFO, type RoutePath } from '../data/siteData';
import { PageBanner, Reveal } from '../components/Common';
import { WhatsAppIcon } from '../components/Icons';

const COURSE_OPTIONS = [
  { value: 'Class IX-X Foundation', label: 'Class IX–X Foundation' },
  {
    value: 'Class XI-XII Science',
    label: 'Class XI–XII Science (PCM / PCB)',
  },
  { value: 'JEE Main & Advanced', label: 'JEE Main & Advanced' },
  { value: 'NEET Preparation', label: 'NEET Preparation' },
  { value: 'GUJCET', label: 'GUJCET Preparation' },
];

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

export function DemoClassPage({
  prefillCourse,
  onNavigate,
}: {
  prefillCourse?: string | null;
  onNavigate: (path: RoutePath) => void;
}) {
  const todayStr = new Date().toISOString().split('T')[0];

  const matchCourse = (raw?: string | null) => {
    if (!raw) return '';
    const lower = raw.toLowerCase();
    const found = COURSE_OPTIONS.find(
      (opt) =>
        opt.value.toLowerCase().includes(lower) ||
        lower.includes(opt.value.toLowerCase())
    );
    return found ? found.value : '';
  };

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [currentClass, setCurrentClass] = useState('');
  const [interestedCourse, setInterestedCourse] = useState(() =>
    matchCourse(prefillCourse)
  );
  const [preferredSubject, setPreferredSubject] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyResult, setReadyResult] = useState<{
    url: string;
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const matched = matchCourse(prefillCourse);
    if (matched) setInterestedCourse(matched);
  }, [prefillCourse]);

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

    if (studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s name.';
    }
    if (!isValidIndianMobile(mobile)) {
      nextErrors.mobile =
        'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!currentClass) {
      nextErrors.currentClass = 'Please select the current class.';
    }
    if (!interestedCourse) {
      nextErrors.interestedCourse = 'Please select an interested course.';
    }
    if (!preferredSubject) {
      nextErrors.preferredSubject = 'Please select a preferred subject.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred demo date.';
    } else {
      const chosen = new Date(`${preferredDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        nextErrors.preferredDate = 'Preferred date cannot be in the past.';
      }
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReadyResult(null);
      return;
    }

    const formatted = [
      '*New Free Demo Class Request — Cube Tutorials*',
      '----------------------------------------',
      `*Student Name:* ${studentName.trim()}`,
      `*Parent/Guardian:* ${parentName.trim()}`,
      `*Mobile:* +91 ${cleanIndianPhone(mobile)}`,
      `*Email:* ${email.trim()}`,
      `*Current Class:* ${currentClass}`,
      `*Interested Course:* ${interestedCourse}`,
      `*Preferred Subject:* ${preferredSubject}`,
      `*Preferred Date:* ${preferredDate}`,
      `*Preferred Time:* ${preferredTime}`,
      `*Additional Message:* ${additionalMessage.trim() || 'None'}`,
      '----------------------------------------',
      'Sent via Cube Tutorials demo class form',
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

  const inputClass = (key: string) =>
    `w-full px-3.5 py-3 rounded-lg border text-[0.95rem] bg-page focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15 transition-colors ${
      errors[key]
        ? 'border-red-600 bg-red-50'
        : 'border-subtle focus:border-navy'
    }`;

  return (
    <div>
      <PageBanner
        currentPage="Request a Free Demo Class"
        title="Request a Free Demo Class"
        subtitle="Experience our 100% offline, small-batch classroom teaching in South Bopal before enrolling."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-9 items-start">
          {/* Demo Booking Form */}
          <Reveal className="bg-white rounded-[24px] p-7 md:p-9 shadow-[var(--shadow-elevated)] border border-subtle">
            <h2 className="text-[1.5rem] font-bold text-navy mb-1.5">
              Student Demo Class Request Form
            </h2>
            <p className="text-muted text-[0.92rem] mb-6">
              Fill in the details below. Upon submission, your request will be
              formatted into a direct WhatsApp message to{' '}
              <strong className="text-navy tabular-nums">
                {SITE_INFO.phoneDisplay}
              </strong>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Student Full Name <span className="text-orange">*</span>
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      clearError('studentName');
                    }}
                    placeholder="e.g. Aarav Patel"
                    className={inputClass('studentName')}
                  />
                  {errors.studentName && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Parent / Guardian Name <span className="text-orange">*</span>
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    value={parentName}
                    onChange={(e) => {
                      setParentName(e.target.value);
                      clearError('parentName');
                    }}
                    placeholder="e.g. Mahesh Patel"
                    className={inputClass('parentName')}
                  />
                  {errors.parentName && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Mobile Number (India) <span className="text-orange">*</span>
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      clearError('mobile');
                    }}
                    placeholder="10-digit mobile number"
                    className={inputClass('mobile')}
                  />
                  {errors.mobile && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="emailAddress"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Email Address <span className="text-orange">*</span>
                  </label>
                  <input
                    id="emailAddress"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    placeholder="parent@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="currentClass"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Current Class <span className="text-orange">*</span>
                  </label>
                  <select
                    id="currentClass"
                    value={currentClass}
                    onChange={(e) => {
                      setCurrentClass(e.target.value);
                      clearError('currentClass');
                    }}
                    className={inputClass('currentClass')}
                  >
                    <option value="">Select current class</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11 Science">Class 11 Science</option>
                    <option value="Class 12 Science">Class 12 Science</option>
                    <option value="Dropper / Repeater">Dropper / Repeater</option>
                  </select>
                  {errors.currentClass && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.currentClass}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interestedCourse"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Interested Course <span className="text-orange">*</span>
                  </label>
                  <select
                    id="interestedCourse"
                    value={interestedCourse}
                    onChange={(e) => {
                      setInterestedCourse(e.target.value);
                      clearError('interestedCourse');
                    }}
                    className={inputClass('interestedCourse')}
                  >
                    <option value="">Select course</option>
                    {COURSE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.interestedCourse && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.interestedCourse}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredSubject"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Preferred Subject <span className="text-orange">*</span>
                  </label>
                  <select
                    id="preferredSubject"
                    value={preferredSubject}
                    onChange={(e) => {
                      setPreferredSubject(e.target.value);
                      clearError('preferredSubject');
                    }}
                    className={inputClass('preferredSubject')}
                  >
                    <option value="">Select subject</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Biology">Biology</option>
                    <option value="All Core Subjects">All Core Subjects</option>
                  </select>
                  {errors.preferredSubject && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.preferredSubject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Preferred Date <span className="text-orange">*</span>
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      clearError('preferredDate');
                    }}
                    className={inputClass('preferredDate')}
                  />
                  {errors.preferredDate && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="preferredTime"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Preferred Time Slot <span className="text-orange">*</span>
                  </label>
                  <select
                    id="preferredTime"
                    value={preferredTime}
                    onChange={(e) => {
                      setPreferredTime(e.target.value);
                      clearError('preferredTime');
                    }}
                    className={inputClass('preferredTime')}
                  >
                    <option value="">Select preferred time</option>
                    <option value="Afternoon (12:00 PM – 3:00 PM)">
                      Afternoon (12:00 PM – 3:00 PM)
                    </option>
                    <option value="Evening (3:30 PM – 6:00 PM)">
                      Evening (3:30 PM – 6:00 PM)
                    </option>
                    <option value="Late Evening (6:00 PM – 8:00 PM)">
                      Late Evening (6:00 PM – 8:00 PM)
                    </option>
                    <option value="Sunday Morning (10:00 AM – 2:00 PM)">
                      Sunday Morning (10:00 AM – 2:00 PM)
                    </option>
                  </select>
                  {errors.preferredTime && (
                    <p className="text-[0.8rem] text-red-600 mt-1">
                      {errors.preferredTime}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="additionalMessage"
                    className="block text-[0.87rem] font-semibold text-navy mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="additionalMessage"
                    rows={3}
                    value={additionalMessage}
                    onChange={(e) => setAdditionalMessage(e.target.value)}
                    placeholder="School board (GSEB/CBSE), specific doubts, or questions..."
                    className={inputClass('additionalMessage')}
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-orange hover:bg-orange-hover text-white font-semibold py-3.5 px-6 rounded-lg shadow-[var(--shadow-orange)] transition-all hover:-translate-y-0.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Request Free Demo via WhatsApp
                  </button>
                </div>
              </div>

              <p className="text-[0.82rem] text-muted mt-3.5 leading-relaxed">
                <strong className="text-navy">Important:</strong> Submitting this
                form prepares a prefilled WhatsApp enquiry. Your demo class
                request is <strong className="text-navy">not confirmed</strong>{' '}
                until Cube Tutorials management responds via WhatsApp or phone.
              </p>
            </form>

            {readyResult && (
              <div
                aria-live="polite"
                className="mt-5 p-4.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[0.92rem]"
              >
                <strong className="block mb-1">WhatsApp Enquiry Ready</strong>
                <p className="text-emerald-800 text-[0.88rem] mb-3">
                  Your demo class details are ready to send to{' '}
                  <strong className="tabular-nums">
                    {SITE_INFO.phoneDisplay}
                  </strong>
                  . This static form does not store bookings on a server; your
                  slot is confirmed once our team responds.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={readyResult.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 bg-white border border-emerald-300 text-emerald-900 font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Details
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </Reveal>

          {/* Sidebar Info */}
          <aside className="space-y-5">
            <Reveal className="bg-navy text-white rounded-[18px] p-7">
              <h3 className="text-white text-[1.25rem] font-bold mb-4">
                What to Expect in Your Demo
              </h3>
              <ul className="space-y-3 text-[0.94rem] text-white/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Attend a live, 100% offline classroom session</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Experience our 25–27 student batch size</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Interact directly with our Subject HODs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Get batch timing &amp; fee details in person</span>
                </li>
              </ul>
            </Reveal>

            <Reveal className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7">
              <h3 className="text-navy text-[1.15rem] font-bold mb-2">
                Prefer to Call Directly?
              </h3>
              <p className="text-muted text-[0.92rem] mb-4">
                Speak with our South Bopal office during opening hours:
              </p>
              <p className="text-[0.9rem] text-ink mb-5 leading-relaxed">
                <strong className="text-navy">Mon–Sat:</strong> 12 PM – 8 PM
                <br />
                <strong className="text-navy">Sunday:</strong> 10 AM – 2 PM
              </p>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold py-3 px-5 rounded-lg transition-colors tabular-nums"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {SITE_INFO.phoneDisplay}
              </a>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
