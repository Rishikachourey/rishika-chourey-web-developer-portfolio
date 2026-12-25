import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  Send,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type {
  ContactFormErrors,
  ContactFormValues,
  ProfileInfo,
  SavedInquiry,
  ServiceItem,
} from '../types/portfolio';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatInquiryMessage,
  validateContactForm,
} from '../utils/portfolio';
import { FloatingBubbles } from './FloatingBubbles';

interface ContactSectionProps {
  profile: ProfileInfo;
  services: ServiceItem[];
  preselectedService: string;
  onInquirySubmitted: (inquiry: SavedInquiry) => void;
  onOpenProfileEditor: () => void;
}

const BUDGET_OPTIONS = [
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
  'Let’s discuss',
];

export function ContactSection({
  profile,
  services,
  preselectedService,
  onInquirySubmitted,
  onOpenProfileEditor,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const defaultService =
    services[0]?.title || 'Landing Pages & Portfolios';

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    service: preselectedService || defaultService,
    budget: '₹15,000 – ₹35,000',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<ContactFormValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedInquiry(null);
    }
  }, [preselectedService]);

  const directWaHref = buildWhatsAppHref(
    profile.whatsapp,
    `Hi ${profile.name}, I saw your portfolio and would like to discuss a website project.`
  );
  const directTelHref = buildTelHref(profile.phone);
  const directMailHref = buildMailtoHref(
    profile.email,
    `Website Inquiry — ${profile.name}`,
    `Hi ${profile.name},\n\nI would like to discuss a new website project.`
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const record: SavedInquiry = {
      id: `inq-${Date.now().toString(36)}`,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      service: values.service,
      budget: values.budget,
      message: values.message.trim(),
      createdAt: new Date().toISOString(),
    };

    onInquirySubmitted(record);
    setSubmittedInquiry({ ...values });
  };

  const resetForm = () => {
    setSubmittedInquiry(null);
    setErrors({});
    setValues({
      name: '',
      email: '',
      phone: '',
      service: preselectedService || defaultService,
      budget: '₹15,000 – ₹35,000',
      message: '',
    });
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${((px - 0.5) * 8).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const inquiryBody = submittedInquiry
    ? formatInquiryMessage(submittedInquiry, profile.name)
    : '';
  const inquiryWaHref = submittedInquiry
    ? buildWhatsAppHref(profile.whatsapp, inquiryBody)
    : directWaHref;
  const inquiryMailHref = submittedInquiry
    ? buildMailtoHref(
        profile.email,
        `Project Inquiry: ${submittedInquiry.service} — ${submittedInquiry.name}`,
        inquiryBody
      )
    : directMailHref;

  const inputClass =
    'w-full px-4 py-2.5 text-sm bg-[#FAFAFA] border border-[#D4D4D8] rounded-xl text-[#111111] placeholder:text-[#71717A] focus:bg-white focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/12 focus:outline-none transition-all';

  return (
    <section
      id="contact"
      ref={ref}
      className={`relative overflow-hidden border-t border-[#E5E7EB] bg-gradient-to-b from-[#F3F4F6] via-[#F7F7F8] to-[#FAFAFA] scroll-mt-16 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <FloatingBubbles variant="contact" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between gap-9">
            <div>
              <p className="text-sm font-semibold text-[#52525B] mb-2">
                Contact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A]">
                Ready to start your website?
              </h2>
              <p className="mt-4 text-base text-[#52525B] leading-relaxed">
                Reach out directly on WhatsApp, give me a call, send an email, or share your project details using the form.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="edge-card tilt-card spotlight-card sheen-wrap group block"
                >
                  <div className="edge-card-inner bg-white p-4 flex items-center justify-between gap-4 transition-colors group-hover:bg-[#F4F4F5]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="sculpt-btn w-12 h-12 bg-[#111111] text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 shadow-md">
                        <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0A0A0A]">
                          Chat on WhatsApp
                        </div>
                        <div className="text-xs font-mono text-[#52525B] truncate">
                          {profile.whatsapp}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#52525B] group-hover:text-[#111111] shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </a>

                <a
                  href={directTelHref}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="edge-card edge-card-alt tilt-card spotlight-card sheen-wrap group block"
                >
                  <div className="edge-card-inner bg-white p-4 flex items-center justify-between gap-4 transition-colors group-hover:bg-[#F4F4F5]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="sculpt-btn w-12 h-12 bg-[#3F3F46] text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-md">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0A0A0A]">
                          Direct Call
                        </div>
                        <div className="text-xs font-mono text-[#52525B] truncate">
                          {profile.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#52525B] group-hover:text-[#111111] shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </a>

                <a
                  href={directMailHref}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="edge-card tilt-card spotlight-card sheen-wrap group block"
                >
                  <div className="edge-card-inner bg-white p-4 flex items-center justify-between gap-4 transition-colors group-hover:bg-[#F4F4F5]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="sculpt-btn w-12 h-12 bg-[#71717A] text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 shadow-md">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0A0A0A]">
                          Send Email
                        </div>
                        <div className="text-xs font-mono text-[#52525B] truncate">
                          {profile.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#52525B] group-hover:text-[#111111] shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </div>

              {/* {profile.isPhonePlaceholder && (
                <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[#52525B] px-1">
                  <span>Using sample phone number. Update it anytime.</span>
                  <button
                    type="button"
                    onClick={onOpenProfileEditor}
                    className="inline-flex items-center gap-1 font-semibold text-[#111111] hover:underline whitespace-nowrap shrink-0"
                  >
                    <Pencil className="w-3 h-3" aria-hidden="true" />
                    Update Number
                  </button>
                </div>
              )} */}
            </div>

            <div className="sculpt-card bg-white border border-[#E4E4E7] p-5 warm-shadow text-sm text-[#52525B] space-y-1">
              <p className="font-semibold text-[#0A0A0A]">
                {profile.availability}
              </p>
              <p>{profile.location}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="edge-card edge-card-alt spotlight-card">
              <div className="edge-card-inner bg-white p-6 sm:p-9">
                {submittedInquiry ? (
                  <div className="py-6 space-y-5">
                    <div className="sculpt-btn inline-flex items-center justify-center w-12 h-12 bg-[#111111] text-white">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                        Thank you, {submittedInquiry.name}.
                      </h3>
                      <p className="mt-2 text-sm md:text-base text-[#52525B] leading-relaxed">
                        Your inquiry for{' '}
                        <strong className="font-semibold text-[#111111]">
                          {submittedInquiry.service}
                        </strong>{' '}
                        has been saved. For the fastest reply, send it straight to WhatsApp or email with one click below.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={inquiryWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sculpt-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 shadow-md"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        Send on WhatsApp
                      </a>
                      <a
                        href={inquiryMailHref}
                        className="sculpt-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Send via Email
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-3 text-sm font-medium text-[#52525B] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5 relative z-10">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                        Project Inquiry Form
                      </h3>
                      <p className="mt-1 text-sm text-[#52525B]">
                        Tell me what you need and I will reply with timeline and estimate.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#111111] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={values.name}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, name: e.target.value }));
                            if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                          }}
                          placeholder="Your name"
                          className={inputClass}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#111111] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={values.email}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, email: e.target.value }));
                            if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                          }}
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-[#111111] mb-1.5"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, phone: e.target.value }));
                            if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className={inputClass}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-sm font-semibold text-[#111111] mb-1.5"
                        >
                          Service Needed
                        </label>
                        <select
                          id="contact-service"
                          value={values.service}
                          onChange={(e) =>
                            setValues((v) => ({ ...v, service: e.target.value }))
                          }
                          className={inputClass}
                        >
                          {services.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Custom Website / Other">
                            Custom Website / Other
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-semibold text-[#111111] mb-1.5"
                      >
                        Estimated Budget (Optional)
                      </label>
                      <select
                        id="contact-budget"
                        value={values.budget}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, budget: e.target.value }))
                        }
                        className={inputClass}
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#111111] mb-1.5"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={values.message}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, message: e.target.value }));
                          if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                        }}
                        placeholder="Share your business type, pages needed, or reference websites..."
                        className={`${inputClass} resize-y`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="btn-flow sculpt-btn inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Send Inquiry
                      </button>
                      <span className="text-xs text-[#71717A]">
                        After submitting, you can also send directly to WhatsApp or Email.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
