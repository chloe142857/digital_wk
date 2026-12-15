import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Map } from 'lucide-react';
import { CoreValueConfig } from '../data/pledgeContent';

interface BadgeCelebrationModalProps {
  value: CoreValueConfig;
  allBadgesEarned: boolean;
  onBackToMap: () => void;
  onGoToCertificateForm: () => void;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  thick: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
}

const CONFETTI_COLORS = ['#273668', '#4B5BF5', '#C89223', '#3B8A66', '#CC5B45', '#F4F1EA'];
const IMPACT_RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export const BadgeCelebrationModal: React.FC<BadgeCelebrationModalProps> = ({
  value,
  allBadgesEarned,
  onBackToMap,
  onGoToCertificateForm,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'stitching' | 'pressed'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'pressed';
    }
    return 'stitching';
  });

  // Unhurried 1.15s stitching + 3D top-spin buildup before pressing onto the page
  useEffect(() => {
    if (phase === 'pressed') return;
    const timer = window.setTimeout(() => {
      setPhase('pressed');
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // Burst embroidered thread ribbons & confetti on press impact
  useEffect(() => {
    if (phase !== 'pressed') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pieces: ConfettiPiece[] = Array.from({ length: 115 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4.5 + Math.random() * 11;
      return {
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 44,
        y: window.innerHeight / 2 - 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        len: 8 + Math.random() * 10,
        thick: 3.5 + Math.random() * 3.5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        alpha: 1,
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.985;
        p.rotation += p.vr;
        if (p.y > canvas.height * 0.78) {
          p.alpha = Math.max(0, p.alpha - 0.022);
        }
        if (p.alpha > 0.02 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.len / 2, -p.thick / 2, p.len, p.thick);
          ctx.restore();
        }
      }
      if (alive) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [phase]);

  const isPressed = phase === 'pressed';
  const radius = 108;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[3px]"
    >
      {/* Thread ribbon & confetti burst canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
      />

      {/* Modal card with heavy press thud */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 14 }}
        animate={
          isPressed
            ? { opacity: 1, scale: [1, 0.972, 1.015, 1], y: [0, 9, -3, 0] }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={
          isPressed
            ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.28 }
        }
        className="relative z-20 w-full max-w-md rounded-xl border-2 border-[#273668] bg-[#F4F1EA] p-6 sm:p-8 text-center shadow-2xl overflow-visible"
      >
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-24 -rotate-1 rounded-[1px]"
        />

        <p className="font-mono-meta text-xs tracking-wider text-zinc-500">
          {isPressed ? `PATCH ATTACHED · ${value.code}` : `STITCHING PATCH · ${value.code}`}
        </p>

        <h3
          id="badge-modal-title"
          className="font-serif-display text-2xl sm:text-[28px] font-bold text-[#1C1F24] mt-1.5"
        >
          {isPressed ? `${value.badgeName} 획득!` : `${value.badgeName} 부착 중...`}
        </h3>

        {/* Large Central Stage with 3D Perspective for Top-Spin (rotateY) + Overlock Stitch Gauge */}
        <div
          style={{ perspective: '1200px' }}
          className="relative my-5 mx-auto w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center"
        >
          {/* Outer Circular Overlock Stitch Progress Gauge (0% -> 100%) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 236 236"
            className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none"
          >
            {/* Subtle base guide ring */}
            <circle
              cx="118"
              cy="118"
              r={radius}
              fill="none"
              stroke="rgba(39, 54, 104, 0.14)"
              strokeWidth="6"
              strokeDasharray="8 6"
            />
            {/* Animated stitching thread ring */}
            <motion.circle
              cx="118"
              cy="118"
              r={radius}
              fill="none"
              stroke={value.accentColor}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.1, ease: [0.35, 0.05, 0.25, 1] }}
            />
          </svg>

          {/* Expanding Stitched Shockwave + Thread Rays on Press Impact */}
          {isPressed && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.78, opacity: 0.95 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute w-48 h-48 rounded-full border-4 border-dashed"
                style={{ borderColor: value.accentColor }}
              />
              {IMPACT_RAYS.map((deg) => (
                <motion.span
                  key={deg}
                  aria-hidden="true"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 1.4, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  style={{
                    transform: `rotate(${deg}deg) translateY(-108px)`,
                    backgroundColor: value.accentColor,
                  }}
                  className="pointer-events-none absolute h-4 w-1 rounded-full"
                />
              ))}
            </>
          )}

          {/* Large Embroidered Patch: Spins on Vertical Axis Like a Top (rotateY) -> Slams Flat! */}
          <motion.div
            initial={{ scale: 0.74, rotateY: 0, filter: 'grayscale(100%)' }}
            animate={
              isPressed
                ? {
                    scale: [1.34, 0.88, 1.05, 1],
                    rotateY: 720,
                    filter: 'grayscale(0%)',
                  }
                : {
                    scale: [0.74, 1.08],
                    rotateY: 540,
                    filter: 'grayscale(100%)',
                  }
            }
            transition={
              isPressed
                ? {
                    scale: { duration: 0.45, times: [0, 0.35, 0.72, 1], ease: [0.16, 1, 0.3, 1] },
                    rotateY: { duration: 0.34, ease: 'easeOut' },
                    filter: { duration: 0.14 },
                  }
                : {
                    scale: { duration: 1.12, ease: [0.25, 0.1, 0.25, 1] },
                    rotateY: { duration: 1.12, ease: [0.4, 0, 0.6, 1] },
                    filter: { duration: 0.2 },
                  }
            }
            style={{ transformStyle: 'preserve-3d' }}
            className="relative z-10 w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center"
          >
            {value.badgeImageUrl ? (
              <img
                src={value.badgeImageUrl}
                alt={value.badgeName}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-contain drop-shadow-xl"
              />
            ) : (
              <div
                className="h-full w-full rounded-full border-4 flex items-center justify-center font-serif-display text-xl font-bold shadow-lg"
                style={{
                  backgroundColor: value.accentSoftBg,
                  borderColor: value.accentColor,
                  color: value.accentColor,
                }}
              >
                {value.badgeName}
              </div>
            )}
          </motion.div>

          {/* Stitched Tag Stamp Slamming onto Corner */}
          {isPressed && (
            <motion.div
              initial={{ scale: 2.3, opacity: 0, rotate: -22 }}
              animate={{ scale: 1, opacity: 1, rotate: -10 }}
              transition={{ duration: 0.28, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute bottom-2 right-1 z-20 inline-flex items-center gap-1 rounded-sm border-2 border-dashed bg-[#F4F1EA]/95 px-2.5 py-1 shadow-md"
              style={{
                borderColor: value.accentColor,
                color: value.accentColor,
              }}
            >
              <Check className="h-3.5 w-3.5 stroke-[3]" />
              <span className="font-mono-meta text-xs font-bold tracking-tight">
                패치 부착 완료
              </span>
            </motion.div>
          )}
        </div>

        <motion.p
          animate={{ opacity: isPressed ? 1 : 0.45 }}
          transition={{ duration: 0.25 }}
          className="text-sm sm:text-base font-medium text-zinc-700 leading-relaxed whitespace-pre-line text-pretty-ko"
        >
          {value.celebrationMessage}
        </motion.p>

        <div className="mt-6 flex flex-col gap-2.5">
          {allBadgesEarned ? (
            <>
              <button
                type="button"
                onClick={onGoToCertificateForm}
                className="w-full min-h-[48px] px-5 py-3 rounded-md bg-[#273668] hover:bg-[#1C284F] text-[#F4F1EA] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>다짐서 작성하러 가기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onBackToMap}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-sm font-medium text-zinc-700 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Map className="h-4 w-4" />
                <span>탐험 지도로 돌아가기</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onBackToMap}
              className="w-full min-h-[48px] px-5 py-3 rounded-md bg-[#273668] hover:bg-[#1C284F] text-[#F4F1EA] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Map className="h-4 w-4" />
              <span>탐험 지도로 돌아가기</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
