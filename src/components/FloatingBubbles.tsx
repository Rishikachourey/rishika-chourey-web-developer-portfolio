interface BubbleSpec {
  className: string;
}

interface FloatingBubblesProps {
  variant?: 'hero' | 'work' | 'skills' | 'services' | 'contact';
}

const BUBBLE_SETS: Record<NonNullable<FloatingBubblesProps['variant']>, BubbleSpec[]> = {
  hero: [
    { className: 'hidden sm:block top-14 left-[4%] w-16 h-16 opacity-65 bubble-float-1' },
    { className: 'bottom-20 left-[38%] w-24 h-24 opacity-45 bubble-float-2' },
    { className: 'top-16 right-[3%] w-12 h-12 opacity-60 bubble-float-3' },
    { className: 'bottom-10 right-[18%] w-20 h-20 opacity-45 bubble-float-1' },
  ],
  work: [
    { className: 'top-16 -left-6 w-28 h-28 opacity-45 bubble-float-2' },
    { className: 'top-1/2 right-[2%] w-16 h-16 opacity-55 bubble-float-1' },
    { className: 'bottom-12 left-[14%] w-12 h-12 opacity-50 bubble-float-3' },
  ],
  skills: [
    { className: 'top-10 right-[7%] w-20 h-20 opacity-50 bubble-float-3' },
    { className: 'bottom-12 left-[5%] w-24 h-24 opacity-45 bubble-float-1' },
    { className: 'top-1/3 left-[46%] w-10 h-10 opacity-45 bubble-float-2' },
  ],
  services: [
    { className: 'top-16 right-[5%] w-24 h-24 opacity-40 bubble-float-2' },
    { className: 'bottom-14 left-[4%] w-14 h-14 opacity-55 bubble-float-1' },
  ],
  contact: [
    { className: 'top-12 left-[4%] w-24 h-24 opacity-50 bubble-float-1' },
    { className: 'bottom-16 right-[5%] w-28 h-28 opacity-45 bubble-float-2' },
    { className: 'top-1/3 right-[32%] w-12 h-12 opacity-50 bubble-float-3' },
  ],
};

export function FloatingBubbles({ variant = 'hero' }: FloatingBubblesProps) {
  const bubbles = BUBBLE_SETS[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {bubbles.map((bubble, idx) => (
        <span key={idx} className={`bubble-orb ${bubble.className}`} />
      ))}
    </div>
  );
}
