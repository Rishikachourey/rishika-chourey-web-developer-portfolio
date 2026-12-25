import { ArrowDownRight, Mail, MessageCircle, Pencil, Phone } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';
import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from '../utils/portfolio';
import { AnimatedNumber } from './AnimatedNumber';
import { FloatingBubbles } from './FloatingBubbles';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  profile: ProfileInfo;
  projectCount: number;
  serviceCount: number;
  skillCount: number;
  onOpenEditor: () => void;
}

export function HeroSection({
  profile,
  projectCount,
  serviceCount,
  skillCount,
  onOpenEditor,
}: HeroSectionProps) {
  const waHref = buildWhatsAppHref(
    profile.whatsapp,
    `Hi ${profile.name}, I saw your portfolio and would like to discuss a website project.`
  );
  const telHref = buildTelHref(profile.phone);
  const mailHref = buildMailtoHref(
    profile.email,
    `Website Project Inquiry — ${profile.name}`,
    `Hi ${profile.name},\n\nI would like to discuss building a website for my business.`
  );

  const metrics = [
    { value: String(projectCount), label: 'Live Client Websites' },
    { value: String(skillCount), label: 'Core Technologies' },
    { value: String(serviceCount), label: 'Web Services Offered' },
    { value: profile.responseTime || '24h', label: 'Average Reply Time' },
  ];

  const headlineWords = profile.heroHeadline.trim().split(/\s+/);
  const headlineLead =
    headlineWords.length > 2 ? headlineWords.slice(0, -2).join(' ') : '';
  const headlineAccent =
    headlineWords.length > 2
      ? headlineWords.slice(-2).join(' ')
      : profile.heroHeadline;

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
  };

  const handleFrameLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="top" className="relative overflow-hidden bg-[#FAFAFA]">
      <div
        aria-hidden="true"
        className="warm-dot-bg pointer-events-none absolute inset-0 opacity-65"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="hero-aura-a absolute -top-36 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(212,212,216,0.5) 0%, rgba(244,244,245,0.2) 55%, transparent 75%)',
          }}
        />
        <div
          className="hero-aura-b absolute top-4 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(161,161,170,0.28) 0%, rgba(228,228,231,0.18) 55%, transparent 75%)',
          }}
        />
      </div>

      <FloatingBubbles variant="hero" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAFAFA] to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#52525B] mb-4 animate-rise">
                {profile.heroKicker}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#0A0A0A] leading-[1.06] max-w-2xl animate-rise animate-rise-delay-1"
                style={{
                  fontSize: 'clamp(2.35rem, 4.6vw, 4rem)',
                  textWrap: 'balance',
                }}
              >
                {headlineLead ? `${headlineLead} ` : ''}
                <span className="text-gradient-flow">{headlineAccent}</span>
              </h1>
              <p className="mt-6 text-base md:text-lg text-[#52525B] leading-relaxed max-w-xl animate-rise animate-rise-delay-2">
                {profile.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 animate-rise animate-rise-delay-3">
                <a
                  href="#work"
                  className="btn-flow sculpt-btn group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0"
                >
                  View Live Work
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                {/* <button
                  type="button"
                  onClick={onOpenEditor}
                  className="sculpt-btn warm-shadow warm-shadow-hover inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#111111] bg-white hover:bg-[#F4F4F5] border border-[#D4D4D8] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Pencil className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  Edit Details
                </button> */}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm animate-rise animate-rise-delay-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-semibold text-[#111111] hover:text-[#52525B] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#52525B] group-hover:text-[#111111] transition-transform duration-150 group-hover:scale-110"
                  aria-hidden="true"
                />
                WhatsApp
              </a>
              <a
                href={telHref}
                className="group inline-flex items-center gap-2 font-semibold text-[#111111] hover:text-[#52525B] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Phone
                  className="w-4 h-4 text-[#52525B] group-hover:text-[#111111] transition-transform duration-150 group-hover:scale-110"
                  aria-hidden="true"
                />
                Call Directly
              </a>
              <a
                href={mailHref}
                className="group inline-flex items-center gap-2 font-semibold text-[#111111] hover:text-[#52525B] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Mail
                  className="w-4 h-4 text-[#52525B] group-hover:text-[#111111] transition-transform duration-150 group-hover:scale-110"
                  aria-hidden="true"
                />
                Email Me
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-0 animate-rise animate-rise-delay-2">
            <div
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              className="edge-card tilt-card animate-float-frame h-full w-full"
            >
              <div className="edge-card-inner overflow-hidden bg-[#E5E7EB]">
                <SafeImage
                  src={profile.heroImage}
                  alt={`${profile.name} web development workspace`}
                  titleFallback={profile.name}
                  className="w-full h-full object-cover animate-subtle-drift"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 animate-rise animate-rise-delay-4">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`edge-card ${
                idx % 2 === 1 ? 'edge-card-alt' : ''
              } hover:-translate-y-1`}
            >
              <div className="edge-card-inner bg-white px-5 py-5">
                <div className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A] tabular-nums">
                  <AnimatedNumber value={metric.value} />
                </div>
                <div className="mt-1 text-xs md:text-sm font-medium text-[#52525B]">
                  {metric.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
