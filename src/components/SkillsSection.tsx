import { useState } from 'react';
import {
  Code2,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  MoveHorizontal,
  Pause,
  Play,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { SkillItem } from '../types/portfolio';
import { FloatingBubbles } from './FloatingBubbles';

interface SkillsSectionProps {
  skills: SkillItem[];
}

function getSkillIcon(name: string, group: SkillItem['group']) {
  const lower = name.toLowerCase();
  if (lower.includes('shopify')) return ShoppingBag;
  if (lower.includes('commerce')) return ShoppingCart;
  if (lower.includes('wordpress')) return Globe;
  if (lower.includes('codeigniter')) return Layers;
  if (lower.includes('php')) return Database;
  if (lower.includes('react')) return Code2;
  if (group === 'Backend') return Database;
  if (group === 'CMS & Commerce') return ShoppingBag;
  return Sparkles;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [viewMode, setViewMode] = useState<'flow' | 'grid'>('flow');
  const [isPaused, setIsPaused] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const midpoint = Math.ceil(skills.length / 2);
  const rowOne = skills.slice(0, midpoint);
  const rowTwo = skills.slice(midpoint).length > 0 ? skills.slice(midpoint) : skills;

  const trackOne = [...rowOne, ...rowOne, ...rowOne, ...rowOne];
  const trackTwo = [...rowTwo, ...rowTwo, ...rowTwo, ...rowTwo];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const renderSkillCard = (skill: SkillItem, idx: number, keyId: string, isFlow: boolean) => {
    const Icon = getSkillIcon(skill.name, skill.group);
    const isAlt = idx % 2 === 1;

    return (
      <div
        key={keyId}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`edge-card ${isAlt ? 'edge-card-alt' : ''} tilt-card spotlight-card group shrink-0 ${
          isFlow ? 'w-[280px] sm:w-[310px]' : 'w-full'
        }`}
      >
        <div className="edge-card-inner bg-white p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <span className="sculpt-btn inline-flex items-center justify-center w-11 h-11 bg-[#F4F4F5] border border-[#E4E4E7] text-[#111111] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#111111] group-hover:text-white">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-[#52525B]">
              {skill.group}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] group-hover:text-[#52525B] transition-colors">
            {skill.name}
          </h3>
          <p className="text-sm text-[#52525B] leading-relaxed">
            {skill.summary}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section
      id="skills"
      ref={ref}
      className={`relative border-t border-[#E5E7EB] bg-[#F3F4F6] py-16 md:py-24 scroll-mt-16 reveal-section overflow-hidden ${
        visible ? 'is-visible' : ''
      }`}
    >
      <FloatingBubbles variant="skills" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#52525B] mb-2">
            Tech Stack
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A]">
            Reliable tools across frontend, backend, and e-commerce.
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="sculpt-btn flex items-center gap-1 p-1 bg-white border border-[#E4E4E7] shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              className={`sculpt-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                viewMode === 'flow'
                  ? 'bg-[#111111] text-white shadow-sm'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Flow View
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
              Grid View
            </button>
          </div>

          {viewMode === 'flow' && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume moving skills' : 'Pause moving skills'}
              className="sculpt-btn inline-flex items-center justify-center w-9 h-9 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#F4F4F5] transition-colors shadow-sm"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {viewMode === 'flow' ? (
        <div
          className={`relative z-10 marquee-wrapper space-y-6 ${
            isPaused ? 'marquee-paused' : ''
          }`}
        >
          <div className="marquee-mask overflow-hidden py-3">
            <div className="animate-marquee gap-5 pr-5">
              {trackOne.map((skill, idx) =>
                renderSkillCard(skill, idx, `r1-${skill.id}-${idx}`, true)
              )}
            </div>
          </div>

          <div className="marquee-mask overflow-hidden py-3">
            <div className="animate-marquee-reverse gap-5 pr-5">
              {trackTwo.map((skill, idx) =>
                renderSkillCard(skill, idx, `r2-${skill.id}-${idx}`, true)
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((skill, idx) => renderSkillCard(skill, idx, skill.id, false))}
        </div>
      )}
    </section>
  );
}
