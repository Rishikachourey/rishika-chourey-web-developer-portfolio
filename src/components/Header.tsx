import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScrollProgress } from './ScrollProgress';

interface HeaderProps {
  name: string;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ name }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] shadow-[0_6px_24px_-16px_rgba(0,0,0,0.12)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 truncate max-w-[220px]"
        >
          {name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111111] transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="btn-flow sculpt-btn hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden sculpt-btn inline-flex items-center justify-center w-11 h-11 border border-[#D4D4D8] bg-white text-[#111111] hover:bg-[#F4F4F5] transition-colors shadow-sm"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-white px-5 py-4 flex flex-col gap-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-2 text-base font-medium text-[#111111] border-b border-[#E5E7EB]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="sculpt-btn mt-3 inline-flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-[#111111]"
          >
            Hire Me
          </a>
        </nav>
      )}
      <ScrollProgress />
    </header>
  );
}
