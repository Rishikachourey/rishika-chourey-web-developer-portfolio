import { Pencil } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';
import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from '../utils/portfolio';

interface FooterProps {
  profile: ProfileInfo;
  onOpenEditor: () => void;
}

export function Footer({ profile, onOpenEditor }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#0A0A0A] text-[#D4D4D8]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm">
        <div className="space-y-1">
          <p className="font-display text-lg font-bold text-white">
            {profile.name}
          </p>
          <p className="text-xs text-[#A1A1AA]">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={buildWhatsAppHref(profile.whatsapp, `Hi ${profile.name}!`)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            WhatsApp
          </a>
          <a
            href={buildTelHref(profile.phone)}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Call
          </a>
          <a
            href={buildMailtoHref(profile.email, `Inquiry — ${profile.name}`, '')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Email
          </a>
          {/* <button
            type="button"
            onClick={onOpenEditor}
            className="sculpt-btn inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-[#111111] bg-white hover:bg-[#E5E7EB] transition-colors whitespace-nowrap shadow-sm"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            Edit Details
          </button> */}
        </div>
      </div>
    </footer>
  );
}
