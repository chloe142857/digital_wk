import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { CoreValueConfig, SchoolInfo } from '../data/pledgeContent';

interface BookSpreadProps {
  pageKey: string;
  school: SchoolInfo;
  values: CoreValueConfig[];
  earnedBadgeIds: string[];
  backLabel?: string;
  onBack?: () => void;
  children: React.ReactNode;
}

export const BookSpread: React.FC<BookSpreadProps> = ({
  pageKey,
  school,
  values,
  earnedBadgeIds,
  backLabel,
  onBack,
  children,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotateX: 6 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="book-perspective relative w-full max-w-[1040px] mx-auto pt-1 pb-1 px-1 sm:px-3"
    >
      {/* Decorative collage bookmark peeking at top right */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute top-0 right-14 rotate-2 bg-[#78575B] text-[#F4F1EA] border-2 border-[#F4F1EA] rounded-t-sm px-4 py-1 shadow-md z-0"
      >
        <span className="font-serif-display text-xs">{school.schoolName} · 2027</span>
      </div>

      {/* Decorative die-cut collage sticker peeking on bottom-left */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute -left-2 bottom-10 -rotate-6 bg-[#F4F1EA] border border-zinc-300 rounded-md px-2.5 py-5 shadow-md z-0 items-center justify-center"
      >
        <span className="font-mono-meta text-[10px] text-zinc-500 [writing-mode:vertical-rl]">
          AI · ETHICS
        </span>
      </div>

      {/* Outer Navy Leather Rim */}
      <div className="relative z-10 rounded-xl sm:rounded-2xl bg-[#273668] p-1.5 sm:p-2 shadow-[0_24px_55px_-12px_rgba(10,20,16,0.58)]">
        <div className="book-perspective relative rounded-lg sm:rounded-xl overflow-hidden bg-[#ECE7DA]">
          {/* Animated Turning Paper Sheet Overlay (sweeps right-to-left across center spine) */}
          <AnimatePresence initial={true}>
            <motion.div
              key={`leaf-${pageKey}`}
              aria-hidden="true"
              initial={{ rotateY: 0, opacity: 0.96 }}
              animate={{ rotateY: -180, opacity: 0 }}
              transition={{ duration: 0.76, ease: [0.45, 0.05, 0.25, 1] }}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-full lg:left-1/2 lg:w-1/2 z-30 passport-paper border-l border-zinc-300 shadow-[-14px_0_28px_rgba(20,24,36,0.22)]"
            />
          </AnimatePresence>

          {/* Animated Page Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={pageKey}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="passport-paper relative rounded-lg sm:rounded-xl overflow-hidden shadow-inner"
            >
            {/* Center book spine stitching on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:flex pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 z-20 flex-col items-center justify-evenly py-10"
            >
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-black/10 shadow-[0_0_12px_rgba(0,0,0,0.12)]" />
              {[0, 1, 2, 3, 4].map((stitch) => (
                <span
                  key={stitch}
                  className="relative h-6 w-1 rounded-full bg-zinc-400/70 shadow-inner"
                />
              ))}
            </div>

            {/* Right edge vertical dot-matrix watermark style label (matches Builder Passport craft) */}
            <div
              aria-hidden="true"
              className="hidden xl:flex pointer-events-none absolute right-2.5 top-16 bottom-16 z-10 flex-col items-center justify-center select-none"
            >
              <span className="font-mono-meta text-[11px] tracking-[0.45em] text-zinc-400/65 [writing-mode:vertical-rl]">
                BURAM PASSPORT
              </span>
            </div>

            {/* Top Compact Notebook Header + 5-Badge Progress Strip */}
            <header className="relative z-10 border-b border-zinc-300/80 px-4 py-2 sm:px-6 sm:py-2.5 flex flex-wrap items-center justify-between gap-2.5 bg-[#F4F1EA]/90">
              <div className="flex items-center gap-3 min-w-0">
                {onBack ? (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-md border border-zinc-300 bg-white/75 hover:bg-white text-xs sm:text-sm font-medium text-[#1C1F24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{backLabel || '돌아가기'}</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1C1F24] whitespace-nowrap shrink-0">
                    <BookOpen className="h-4 w-4 text-[#273668]" />
                    <span>{school.schoolName}</span>
                  </div>
                )}
                <span className="hidden md:inline text-xs text-zinc-400">·</span>
                <span className="hidden md:inline text-xs text-zinc-600 truncate">
                  {school.pledgeTitle}
                </span>
              </div>

              {/* 5-Badge Persistent Collector Strip (Grayscale -> Color) */}
              <div className="flex items-center gap-2 shrink-0 ml-auto">
                <span className="font-mono-meta text-[11px] text-zinc-600 whitespace-nowrap">
                  배지 {earnedBadgeIds.length}/{values.length}
                </span>
                <div className="flex items-center gap-1.5" aria-label="모은 배지 현황">
                  {values.map((val) => {
                    const earned = earnedBadgeIds.includes(val.id);
                    return (
                      <div
                        key={val.id}
                        title={`${val.badgeName} (${earned ? '획득' : '미획득'})`}
                        className={`h-7 px-2 rounded-sm border flex items-center justify-center text-[11px] font-medium transition-all duration-300 whitespace-nowrap ${
                          earned
                            ? 'shadow-xs font-semibold'
                            : 'bg-zinc-200/90 border-zinc-400/70 text-zinc-500 grayscale'
                        }`}
                        style={
                          earned
                            ? {
                                backgroundColor: val.accentSoftBg,
                                borderColor: val.accentColor,
                                color: val.accentColor,
                              }
                            : undefined
                        }
                      >
                        {val.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            </header>

            {/* Inner Spread Content */}
            <div className="relative z-10 p-3.5 sm:p-5 lg:px-8 lg:py-4">
              {children}
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
