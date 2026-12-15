import React from 'react';

interface DeskEnvironmentProps {
  children: React.ReactNode;
}

const RULER_NUMBERS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

export const DeskEnvironment: React.FC<DeskEnvironmentProps> = ({ children }) => {
  return (
    <div className="cutting-mat-bg relative min-h-screen w-full overflow-x-hidden flex flex-col items-center justify-center px-3 py-3 sm:px-5 sm:py-5">
      {/* Top cutting-mat ruler markings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-8 border-b border-white/20 hidden sm:flex items-end justify-between px-8 text-[11px] font-mono-meta text-white/55 select-none"
      >
        {RULER_NUMBERS.map((num) => (
          <div key={num} className="flex flex-col items-center gap-1">
            <span>{num}</span>
            <span className="h-2 w-px bg-white/35" />
          </div>
        ))}
      </div>

      {/* Bottom cutting-mat ruler markings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-7 border-t border-white/15 hidden sm:flex items-start justify-between px-8 text-[11px] font-mono-meta text-white/45 select-none"
      >
        {RULER_NUMBERS.map((num) => (
          <div key={num} className="flex flex-col items-center gap-1">
            <span className="h-2 w-px bg-white/30" />
            <span>{num - 2}</span>
          </div>
        ))}
      </div>

      {/* Soft dappled sunlight & tree-leaf shadow overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden opacity-40 mix-blend-multiply"
      >
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 900">
          <defs>
            <filter id="leaf-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>
          <g filter="url(#leaf-blur)" fill="#16291b">
            <ellipse cx="140" cy="110" rx="190" ry="95" transform="rotate(-24 140 110)" opacity="0.32" />
            <ellipse cx="990" cy="160" rx="220" ry="110" transform="rotate(18 990 160)" opacity="0.35" />
            <ellipse cx="1080" cy="520" rx="250" ry="130" transform="rotate(-15 1080 520)" opacity="0.28" />
            <ellipse cx="120" cy="760" rx="210" ry="100" transform="rotate(20 120 760)" opacity="0.34" />
            <ellipse cx="640" cy="420" rx="160" ry="80" transform="rotate(-35 640 420)" opacity="0.14" />
          </g>
        </svg>
      </div>

      {/* Main passport / notebook stage */}
      <main className="relative z-10 w-full flex flex-col items-center justify-center my-auto">
        {children}
      </main>
    </div>
  );
};
