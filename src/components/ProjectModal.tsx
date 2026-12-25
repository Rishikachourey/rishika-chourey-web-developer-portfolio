import { useEffect } from 'react';
import {
  ArrowUpRight,
  Check,
  Lock,
  MessageCircle,
  Pencil,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import {
  buildWhatsAppHref,
  formatDisplayUrl,
  normalizeExternalUrl,
} from '../utils/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  ownerName: string;
  ownerWhatsapp: string;
  onClose: () => void;
  onEdit: (projectId: string) => void;
  onDiscussSimilar: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  ownerName,
  ownerWhatsapp,
  onClose,
  onEdit,
  onDiscussSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const liveUrl = normalizeExternalUrl(project.url);
  const displayUrl = formatDisplayUrl(project.url);
  const waHref = buildWhatsAppHref(
    ownerWhatsapp,
    `Hi ${ownerName}, I saw ${project.title} (${liveUrl}) on your portfolio and would like something similar.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="sculpt-card w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#D4D4D8] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.45)] animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 bg-[#F4F4F5] border-b border-[#E5E7EB]">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#E4E4E7] text-xs font-mono text-[#52525B] hover:text-[#111111] transition-colors min-w-0 truncate"
          >
            <Lock className="w-3 h-3 shrink-0 text-[#52525B]" aria-hidden="true" />
            <span className="truncate">{displayUrl}</span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            {/* <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(project.id);
              }}
              className="sculpt-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111111] bg-white hover:bg-[#E4E4E7] border border-[#D4D4D8] transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              Edit
            </button> */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sculpt-btn inline-flex items-center justify-center w-9 h-9 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#E4E4E7] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-[210px] sm:h-[250px] w-full bg-[#E5E7EB] overflow-hidden border-b border-[#E5E7EB]">
          <SafeImage
            src={project.image}
            alt={`${project.title} preview`}
            titleFallback={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#71717A]">
            <span className="text-[#111111]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            {project.clientType && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.clientType}</span>
              </>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A]"
          >
            {project.title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-3xl">
            {project.fullDescription || project.shortDescription}
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-[#E5E7EB]">
            <div className="md:col-span-7">
              <h3 className="text-sm font-bold text-[#0A0A0A] mb-3">
                Key Highlights
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#52525B]"
                  >
                    <Check
                      className="w-4 h-4 text-[#111111] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-sm font-bold text-[#0A0A0A] mb-3">
                Technologies Used
              </h3>
              <p className="text-sm font-mono text-[#52525B] leading-relaxed">
                {project.techStack.join(' · ') || 'Custom Web Build'}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center gap-3">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flow sculpt-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 shadow-md"
            >
              Open Live Website
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sculpt-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3F3F46] hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 shadow-md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscussSimilar(project.title);
              }}
              className="sculpt-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] transition-colors whitespace-nowrap shrink-0"
            >
              Request Similar Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
