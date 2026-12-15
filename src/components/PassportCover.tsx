import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CoreValueConfig, SchoolInfo } from '../data/pledgeContent';
import { BadgeSlot, CrestSlot } from './BadgeSlot';

interface PassportCoverProps {
  school: SchoolInfo;
  values: CoreValueConfig[];
  earnedBadgeIds: string[];
  onStart: () => void;
}

export const PassportCover: React.FC<PassportCoverProps> = ({
  school,
  values,
  earnedBadgeIds,
  onStart,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenCover = () => {
    if (isOpening) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onStart();
      return;
    }
    setIsOpening(true);
    window.setTimeout(() => {
      onStart();
    }, 620);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotate: -0.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="book-perspective relative w-full max-w-[520px] mx-auto pt-4 pb-2 px-2 sm:px-4"
    >
      {/* Collage ticket / postcard tabs peeking out behind cover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-12 sm:left-16 -rotate-3 bg-[#78575B] text-[#F4F1EA] border-2 border-[#F4F1EA] rounded-sm px-4 py-1 shadow-md z-0"
      >
        <span className="font-serif-display text-xs tracking-wide">{school.academicYear} 학생 서약</span>
      </div>

      <div
        aria-hidden="true"
        className="hidden sm:flex absolute right-0 top-1/3 translate-x-2 rotate-6 bg-[#E5C97B] text-[#1C1F24] border-2 border-[#F4F1EA] rounded-sm px-2.5 py-4 shadow-md z-0 flex-col items-center"
      >
        <span className="font-mono-meta text-[10px] font-semibold tracking-widest [writing-mode:vertical-rl]">
          AI · EDUTECH
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden sm:block absolute right-1 bottom-12 translate-x-2 -rotate-3 bg-[#E37A72] border-2 border-[#F4F1EA] rounded-sm w-16 h-20 shadow-md z-0 p-1.5"
      >
        <div className="h-full w-full bg-[#F4F1EA]/90 rounded-[1px]" />
      </div>

      {/* Book block container holding cream inner first page + swinging navy leather cover */}
      <div className="relative z-10 rounded-l-md rounded-r-2xl">
        {/* Inner cream paper visible underneath as cover swings open */}
        <div
          aria-hidden="true"
          className="passport-paper absolute inset-1 rounded-l-sm rounded-r-xl border border-zinc-300 shadow-inner flex flex-col items-center justify-center p-8 text-center"
        >
          <p className="font-mono-meta text-xs tracking-[0.25em] text-zinc-400">
            OPENING PASSPORT...
          </p>
          <p className="font-serif-display text-lg font-bold text-[#273668] mt-2">
            {school.schoolName} · {school.academicYear}
          </p>
        </div>

        {/* Swinging Deep Navy Leather Front Cover */}
        <motion.div
          animate={
            isOpening
              ? { rotateY: -112, opacity: 0.12 }
              : { rotateY: 0, opacity: 1 }
          }
          transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="passport-leather relative z-10 rounded-l-md rounded-r-2xl p-2.5 sm:p-3.5 text-[#E6EBF5]"
        >
          {/* Stitched border frame */}
          <div className="rounded-l-sm rounded-r-xl border border-dashed border-[#A6B5DF]/40 px-4 py-5 sm:px-7 sm:py-6 flex flex-col items-center text-center">
            {/* Spine vertical crease */}
            <div
              aria-hidden="true"
              className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-px bg-black/35 shadow-[1px_0_0_rgba(255,255,255,0.12)]"
            />

            {/* Top row: School name & year */}
            <div className="w-full flex items-center justify-between text-xs sm:text-sm font-medium text-[#D5DDF0] pl-2">
              <span className="tracking-wide">{school.schoolName}</span>
              <span className="font-mono-meta tracking-wider text-[#B6C3E6]">2027</span>
            </div>

            {/* Pledge Title */}
            <div className="mt-4 sm:mt-5 max-w-sm pl-2">
              <p className="font-mono-meta text-[11px] tracking-[0.2em] text-[#B8C4E4] mb-1.5">
                STUDENT PASSPORT
              </p>
              <h1 className="font-serif-display text-2xl sm:text-[26px] font-bold leading-snug text-[#EEF2FB]">
                {school.coverTitleLines.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            {/* School Crest */}
            <div className="my-4 sm:my-5 pl-2 flex flex-col items-center gap-2">
              <CrestSlot school={school} variant="cover" />
            </div>

            {/* 5 Badges to Collect (Grayscale) */}
            <div className="w-full pl-2">
              <p className="text-xs text-[#C6D0EB] mb-2.5">
                앞으로 모을 5대 핵심 가치 배지
              </p>
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 justify-items-center">
                {values.map((val) => (
                  <BadgeSlot
                    key={val.id}
                    value={val}
                    earned={earnedBadgeIds.includes(val.id)}
                    size="xs"
                    onDarkSurface
                  />
                ))}
              </div>
            </div>

            {/* Start CTA Button */}
            <div className="mt-5 sm:mt-6 w-full pl-2">
              <button
                type="button"
                onClick={handleOpenCover}
                disabled={isOpening}
                className="w-full min-h-[46px] px-6 py-2.5 rounded-lg bg-[#F4F1EA] hover:bg-white text-[#1C284F] font-semibold text-base flex items-center justify-center gap-2 shadow-md transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA] cursor-pointer"
              >
                <span>여권 펼치기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
