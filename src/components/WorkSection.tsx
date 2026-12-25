import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  Lock,
  Pause,
  Pencil,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/defaultPortfolio';
import { useReveal } from '../hooks/useReveal';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import {
  filterProjects,
  formatDisplayUrl,
  normalizeExternalUrl,
} from '../utils/portfolio';
import { FloatingBubbles } from './FloatingBubbles';
import { SafeImage } from './SafeImage';

interface WorkSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onEditProject: (projectId: string) => void;
  onAddProject: () => void;
}

export function WorkSection({
  projects,
  onSelectProject,
  onEditProject,
  onAddProject,
}: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered = filterProjects(projects, activeCategory);
  const count = filtered.length;

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory, viewMode]);

  const scrollToSlide = (nextIdx: number) => {
    if (count === 0) return;
    const wrapped = ((nextIdx % count) + count) % count;
    setActiveIndex(wrapped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[wrapped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: Math.max(0, card.offsetLeft - track.offsetLeft),
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (viewMode !== 'slider' || count <= 1 || isPaused || isHovered) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % count;
        const track = trackRef.current;
        if (track) {
          const card = track.children[next] as HTMLElement | undefined;
          if (card) {
            track.scrollTo({
              left: Math.max(0, card.offsetLeft - track.offsetLeft),
              behavior: 'smooth',
            });
          }
        }
        return next;
      });
    }, 3900);

    return () => window.clearInterval(timer);
  }, [viewMode, count, isPaused, isHovered]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty('--rx', `${((0.5 - py) * 5.5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${((px - 0.5) * 6.5).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const renderCard = (project: ProjectItem, idx: number, isSlider: boolean) => {
    const isPortraitInGrid = !isSlider && idx % 2 === 1;
    const isMirroredEdge = idx % 2 === 1;
    const liveUrl = normalizeExternalUrl(project.url);
    const displayUrl = formatDisplayUrl(project.url);

    // Asymmetric Portrait & Landscape bento layout in Mixed Grid mode
    let gridSpanClass = 'lg:col-span-6';
    if (!isSlider) {
      if (idx === 0) gridSpanClass = 'lg:col-span-7';
      else if (idx === 1) gridSpanClass = 'lg:col-span-5';
      else if (idx === 2) gridSpanClass = 'lg:col-span-5';
      else if (idx === 3) gridSpanClass = 'lg:col-span-7';
      else gridSpanClass = 'lg:col-span-12';
    }

    const isWideFeature = !isSlider && idx === 4 && filtered.length >= 5;

    return (
      <article
        key={`${activeCategory}-${viewMode}-${project.id}`}
        onMouseMove={handleCardMove}
        onMouseLeave={handleCardLeave}
        style={{ animationDelay: `${idx * 65}ms` }}
        className={`edge-card ${isMirroredEdge ? 'edge-card-alt' : ''} tilt-card spotlight-card animate-card-enter group flex flex-col ${
          isSlider
            ? 'shrink-0 w-[86vw] sm:w-[440px] lg:w-[490px] snap-start'
            : gridSpanClass
        }`}
      >
        <div className="edge-card-inner flex flex-col h-full overflow-hidden bg-white">
          {/* Crisp monochrome browser bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F4F4F5] border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4D4D8]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#A1A1AA]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#18181B]" />
              </span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${displayUrl} in a new tab`}
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-mono text-[#52525B] hover:text-[#111111] hover:border-[#111111]/40 transition-colors min-w-0 max-w-full shadow-xs"
              >
                <Lock className="w-3 h-3 shrink-0 text-[#52525B]" aria-hidden="true" />
                <span className="truncate">{displayUrl}</span>
              </a>
            </div>

            <div className="flex items-center gap-1 shrink-0 relative z-10">
              {/* <button
                type="button"
                onClick={() => onEditProject(project.id)}
                aria-label={`Edit ${project.title}`}
                className="p-2 rounded-md text-[#52525B] hover:text-[#111111] hover:bg-[#E4E4E7] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              </button> */}
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live website`}
                className="p-2 rounded-md text-[#52525B] hover:text-[#111111] hover:bg-[#E4E4E7] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Uniform aspect-[16/10] in Flow Slider; Mixed Portrait & Landscape in Mixed Grid */}
          <div
            className={
              isWideFeature
                ? 'grid grid-cols-1 lg:grid-cols-12 flex-1'
                : 'flex flex-col flex-1'
            }
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className={`sheen-wrap relative block overflow-hidden bg-[#E5E7EB] text-left focus-visible:outline-offset-[-2px] ${
                isWideFeature
                  ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[300px]'
                  : isSlider
                    ? 'aspect-[16/10] w-full'
                    : isPortraitInGrid
                      ? 'aspect-[4/4.5] lg:h-[300px]'
                      : 'aspect-[16/10] lg:h-[300px]'
              }`}
              aria-label={`Inspect details for ${project.title}`}
            >
              <SafeImage
                src={project.image}
                alt={`${project.title} — ${project.clientType}`}
                titleFallback={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />
            </button>

            <div
              className={`p-5 sm:p-6 flex flex-col justify-between gap-4 relative z-10 flex-1 ${
                isWideFeature ? 'lg:col-span-5 lg:p-8' : ''
              }`}
            >
              <div>
                <p className="text-xs text-[#71717A] font-medium flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[#111111] font-semibold">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums font-mono">{project.year}</span>
                  {!isSlider && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                        {isPortraitInGrid ? 'Portrait' : 'Landscape'}
                      </span>
                    </>
                  )}
                </p>

                <h3 className="mt-2 font-display text-xl md:text-2xl font-bold tracking-tight text-[#0A0A0A]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left hover:text-[#52525B] transition-colors"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className={`mt-2.5 text-sm text-[#52525B] leading-relaxed ${isSlider ? 'line-clamp-3' : ''}`}>
                  {project.shortDescription}
                </p>

                {project.techStack.length > 0 && (
                  <p className="mt-3 text-xs text-[#71717A] font-mono truncate">
                    {project.techStack.join(' · ')}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#52525B] transition-colors whitespace-nowrap shrink-0"
                >
                  Visit Live Site
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-sm font-semibold text-[#52525B] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="work"
      ref={ref}
      className={`relative overflow-hidden bg-[#FAFAFA] py-16 md:py-24 scroll-mt-16 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <FloatingBubbles variant="work" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-sm font-semibold text-[#52525B] mb-2">
                Selected Live Work
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Live websites built for real clients.
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <div className="sculpt-btn flex items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7] shadow-sm">
                <button
                  type="button"
                  onClick={() => setViewMode('slider')}
                  className={`sculpt-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    viewMode === 'slider'
                      ? 'bg-[#111111] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  Motion Reel
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`sculpt-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    viewMode === 'grid'
                      ? 'bg-[#111111] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  Mixed Grid
                </button>
              </div>

              {viewMode === 'slider' && count > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Resume slider flow' : 'Pause slider flow'}
                    className="sculpt-btn inline-flex items-center justify-center w-9 h-9 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#F4F4F5] transition-colors shadow-sm"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex - 1)}
                    aria-label="Previous website"
                    className="sculpt-btn inline-flex items-center justify-center w-9 h-9 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#F4F4F5] transition-colors shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex + 1)}
                    aria-label="Next website"
                    className="sculpt-btn inline-flex items-center justify-center w-9 h-9 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#F4F4F5] transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="sculpt-btn flex items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7] overflow-x-auto max-w-full w-fit shadow-sm">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`sculpt-btn px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#111111] shadow-sm'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="sculpt-card border border-[#E4E4E7] bg-white p-12 text-center warm-shadow">
            <p className="text-base font-semibold text-[#111111]">
              No websites in this category yet.
            </p>
            <p className="mt-1 text-sm text-[#52525B]">
              Try selecting another filter or add a new live website from the editor.
            </p>
            <button
              type="button"
              onClick={onAddProject}
              className="sculpt-btn mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-colors"
            >
              Add Website
            </button>
          </div>
        ) : viewMode === 'slider' ? (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Uniform-height, aligned cards across Motion Reel */}
            <div
              ref={trackRef}
              className="no-scrollbar flex items-stretch gap-6 lg:gap-7 overflow-x-auto snap-x snap-mandatory py-5 px-2 -mx-2 scroll-smooth"
            >
              {filtered.map((project, idx) => renderCard(project, idx, true))}
            </div>

            {count > 1 && (
              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {filtered.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Show ${project.title}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeIndex === idx
                          ? 'w-9 bg-[#111111]'
                          : 'w-2 bg-[#D4D4D8] hover:bg-[#71717A]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-[#52525B] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(count).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {filtered.map((project, idx) => renderCard(project, idx, false))}
          </div>
        )}
      </div>
    </section>
  );
}
