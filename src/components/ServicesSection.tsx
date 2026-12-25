import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { ServiceItem } from '../types/portfolio';
import { FloatingBubbles } from './FloatingBubbles';

interface ServicesSectionProps {
  services: ServiceItem[];
  onInquireService: (serviceTitle: string) => void;
}

export function ServicesSection({
  services,
  onInquireService,
}: ServicesSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`relative overflow-hidden border-t border-[#E5E7EB] bg-white scroll-mt-16 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <FloatingBubbles variant="services" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#52525B] mb-2">
            Services
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A]">
            What I can build for your business.
          </h2>
          <p className="mt-3 text-base text-[#52525B] leading-relaxed">
            Every website is mobile-responsive, fast to load, and delivered ready for real clients and search engines.
          </p>
        </div>

        <div className="space-y-4">
          {services.map((service, idx) => (
            <div
              key={service.id}
              style={{ transitionDelay: `${idx * 65}ms` }}
              className={`reveal-item edge-card ${
                idx % 2 === 1 ? 'edge-card-alt' : ''
              } group transition-transform duration-250 hover:-translate-y-1`}
            >
              <div className="edge-card-inner bg-[#FAFAFA] group-hover:bg-white p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start transition-colors">
                <div className="md:col-span-1 font-mono text-sm font-semibold text-[#52525B] tabular-nums pt-1">
                  {service.index}.
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#0A0A0A] group-hover:text-[#52525B] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[#71717A]">
                    Typical timeline: {service.startingTimeline}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm md:text-[15px] text-[#52525B] leading-relaxed">
                    {service.description}
                  </p>
                  <p className="mt-2 text-xs text-[#71717A]">
                    Includes: {service.deliverables}
                  </p>
                </div>

                <div className="md:col-span-2 md:text-right pt-1">
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="sculpt-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#111111] bg-white border border-[#D4D4D8] group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] transition-all whitespace-nowrap shrink-0 shadow-xs"
                  >
                    Inquire
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
