import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Backpack,
  Check,
  CheckCircle2,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CoreValueConfig,
  MissionOption,
  MissionSceneChoice,
  MissionStepData,
} from '../data/pledgeContent';
import { BadgeSlot } from './BadgeSlot';

interface ValueMissionViewProps {
  value: CoreValueConfig;
  descriptionText: string;
  step: MissionStepData;
  isEarned: boolean;
  isCompleted: boolean;
  pledgeCount: number;
  checkedPledgeCount: number;
  onCompleteMission: () => void;
  onSelectStage: (stage: 'mission' | 'pledges') => void;
}

/**
 * Rich multi-layered stationery SVG artworks for Agency (주도성) options
 * and Purposefulness (합목적성) classroom scenes.
 */
const OptionStationeryArt: React.FC<{ optionId: string }> = ({ optionId }) => {
  switch (optionId) {
    // --- Agency (주도성) ---
    case 'agency-m1':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
          <rect x="6" y="10" width="32" height="28" rx="3" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.8" />
          <line x1="22" y1="10" x2="22" y2="38" stroke="#1C1F24" strokeWidth="1.4" />
          <line x1="10" y1="17" x2="19" y2="17" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="10" y1="22" x2="19" y2="22" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="10" y1="27" x2="17" y2="27" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M26 16h8M26 21h7M26 26h8" stroke="#4B5BF5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 10v9l2-1.6 2 1.6v-9z" fill="#E5C97B" stroke="#1C1F24" strokeWidth="1.2" />
          <path d="M35 8l5 5-12 12-6 1 1-6z" fill="#4B5BF5" stroke="#1C1F24" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M33 10l5 5" stroke="#FAF8F3" strokeWidth="1.4" />
        </svg>
      );
    case 'agency-m2':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
          <path
            d="M8 15a3 3 0 0 1 3-3h26a3 3 0 0 1 3 3v4a3 3 0 0 0 0 6v4a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3v-4a3 3 0 0 0 0-6z"
            fill="#F4EBD9"
            stroke="#1C1F24"
            strokeWidth="1.8"
          />
          <line x1="17" y1="13" x2="17" y2="35" stroke="#1C1F24" strokeWidth="1.3" strokeDasharray="2.5 2.5" />
          <circle cx="29" cy="24" r="6.5" fill="#E5C97B" stroke="#1C1F24" strokeWidth="1.5" />
          <path d="M29 19.5l1.4 2.8 3.1.4-2.2 2.2.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.2 3.1-.4z" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.1" />
          <circle cx="12.5" cy="24" r="2" fill="#CC5B45" />
        </svg>
      );
    case 'agency-m3':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
          <rect x="9" y="8" width="24" height="31" rx="2.5" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.8" />
          <rect x="13" y="14" width="16" height="4" rx="1" fill="#FDE68A" />
          <line x1="13" y1="16" x2="29" y2="16" stroke="#1C1F24" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="13" y1="22" x2="27" y2="22" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="13" y="26" width="14" height="4" rx="1" fill="#C7D2FE" />
          <line x1="13" y1="28" x2="27" y2="28" stroke="#4B5BF5" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="33" x2="22" y2="33" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M36 14l4 4-11 16-5 2 2-5z" fill="#3B8A66" stroke="#1C1F24" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="35" y="13" width="5" height="4" transform="rotate(40 37.5 15)" fill="#F2BEB4" stroke="#1C1F24" strokeWidth="1.3" />
        </svg>
      );
    case 'agency-m4':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
          <rect x="13" y="8" width="22" height="27" rx="2" fill="#E2E8F0" stroke="#1C1F24" strokeWidth="1.6" />
          <rect x="9" y="13" width="22" height="27" rx="2" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.8" />
          <line x1="13" y1="19" x2="27" y2="19" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="24" x2="27" y2="24" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="29" x2="23" y2="29" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M27 32h13v4H27z" fill="#CC5B45" stroke="#1C1F24" strokeWidth="1.5" />
          <path d="M31 24h5v8h-5z" fill="#D4A373" stroke="#1C1F24" strokeWidth="1.5" />
          <circle cx="33.5" cy="22" r="3.5" fill="#D4A373" stroke="#1C1F24" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
          <rect x="10" y="10" width="24" height="30" rx="3" fill="#DDE4F5" stroke="#1C1F24" strokeWidth="1.8" />
          <rect x="13" y="14" width="18" height="23" rx="1.5" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.3" />
          <rect x="17" y="7" width="10" height="5" rx="1.5" fill="#E5C97B" stroke="#1C1F24" strokeWidth="1.5" />
          <circle cx="17" cy="20" r="1.5" fill="#4B5BF5" />
          <line x1="20.5" y1="20" x2="28" y2="20" stroke="#1C1F24" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="17" cy="25.5" r="1.5" fill="#4B5BF5" />
          <line x1="20.5" y1="25.5" x2="28" y2="25.5" stroke="#1C1F24" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="17" cy="31" r="1.5" fill="#4B5BF5" />
          <line x1="20.5" y1="31" x2="26" y2="31" stroke="#1C1F24" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="34" cy="33" r="7" fill="#3B8A66" stroke="#1C1F24" strokeWidth="1.6" />
          <path d="M31 33l2 2.2 4-4.2" fill="none" stroke="#FAF8F3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

/**
 * Detailed classroom stationery SVG for each Purposefulness scene.
 */
const PurposeSceneArt: React.FC<{ sceneId: string }> = ({ sceneId }) => {
  switch (sceneId) {
    case 'purpose-s1':
      // Study notebook + sticky highlight + pencil (Concept review)
      return (
        <svg viewBox="0 0 64 56" className="h-14 w-16 shrink-0" aria-hidden="true">
          <rect x="8" y="8" width="38" height="40" rx="3.5" fill="#FCF5E3" stroke="#1C1F24" strokeWidth="1.8" />
          <line x1="15" y1="8" x2="15" y2="48" stroke="#E5C97B" strokeWidth="1.8" />
          <rect x="20" y="15" width="20" height="5" rx="1" fill="#FDE68A" />
          <line x1="20" y1="17.5" x2="39" y2="17.5" stroke="#1C1F24" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="26" x2="38" y2="26" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="32" x2="34" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="38" x2="30" y2="38" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M47 15l7 7-17 20-8 2 2-8z" fill="#C89223" stroke="#1C1F24" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M45 17l7 7" stroke="#FAF8F3" strokeWidth="1.4" />
        </svg>
      );
    case 'purpose-s2':
      // Essay / math problem worksheet + magnifying glass hint
      return (
        <svg viewBox="0 0 64 56" className="h-14 w-16 shrink-0" aria-hidden="true">
          <rect x="9" y="7" width="34" height="42" rx="3" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.8" />
          <path d="M15 17h18M15 24h14M15 31h10" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15 38l5-4 4 4 6-7" fill="none" stroke="#C89223" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="42" cy="30" r="10.5" fill="#FCF5E3" fillOpacity="0.92" stroke="#1C1F24" strokeWidth="1.9" />
          <circle cx="42" cy="30" r="6.5" fill="none" stroke="#C89223" strokeWidth="1.4" strokeDasharray="2.5 2" />
          <path d="M49.5 37.5l7.5 7.5" stroke="#854D0E" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="39.5" cy="27.5" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'purpose-s3':
      // School Divot tablet frame with focused study checklist
      return (
        <svg viewBox="0 0 64 56" className="h-14 w-16 shrink-0" aria-hidden="true">
          <rect x="10" y="9" width="44" height="38" rx="4.5" fill="#273668" stroke="#1C1F24" strokeWidth="1.8" />
          <rect x="14" y="13" width="36" height="30" rx="2" fill="#FAF8F3" />
          <rect x="18" y="17" width="16" height="4" rx="1" fill="#EBD399" />
          <rect x="18" y="25" width="28" height="4" rx="1" fill="#E2E8F0" />
          <rect x="18" y="32" width="22" height="4" rx="1" fill="#E2E8F0" />
          <circle cx="44" cy="19" r="5" fill="#C89223" stroke="#1C1F24" strokeWidth="1.4" />
          <path d="M42 19l1.4 1.5 2.8-3" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      // Presentation card + speech reflection badge
      return (
        <svg viewBox="0 0 64 56" className="h-14 w-16 shrink-0" aria-hidden="true">
          <rect x="8" y="11" width="36" height="30" rx="3" fill="#FAF8F3" stroke="#1C1F24" strokeWidth="1.8" />
          <line x1="14" y1="19" x2="36" y2="19" stroke="#1C1F24" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="14" y1="25" x2="32" y2="25" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="31" x2="27" y2="31" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M34 29a9 8 0 0 1 18 0c0 3.8-3 7-7 7.8L41 42v-4.3c-4-.6-7-4-7-8.7z"
            fill="#FCF5E3"
            stroke="#1C1F24"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M39.5 29l2.4 2.5 5-5" fill="none" stroke="#C89223" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

/**
 * Gold Magnifying Lens + Crystal Emblem for Left Page Learning Purpose Board
 */
const PurposeLensHeaderArt: React.FC<{ clearedCount: number; totalCount: number }> = ({
  clearedCount,
  totalCount,
}) => (
  <svg viewBox="0 0 120 78" className="h-16 w-24 shrink-0" aria-hidden="true">
    {/* Notebook base sheet */}
    <rect x="10" y="10" width="96" height="58" rx="5" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="1.6" />
    <line x1="22" y1="24" x2="60" y2="24" stroke="#E2DCD0" strokeWidth="2" strokeLinecap="round" />
    <line x1="22" y1="35" x2="54" y2="35" stroke="#E2DCD0" strokeWidth="2" strokeLinecap="round" />
    <line x1="22" y1="46" x2="58" y2="46" stroke="#E2DCD0" strokeWidth="2" strokeLinecap="round" />
    {/* Progress gems inside crystal */}
    <polygon
      points="80,17 92,28 87,52 73,52 68,28"
      fill={clearedCount >= totalCount ? '#FDE68A' : '#FCF5E3'}
      stroke="#1C1F24"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <polyline points="68,28 80,34 92,28" fill="none" stroke="#C89223" strokeWidth="1.4" />
    <line x1="80" y1="17" x2="80" y2="52" stroke="#C89223" strokeWidth="1.3" />
    {/* Gold Magnifying Glass hovering */}
    <circle cx="72" cy="36" r="19" fill="#FFFDF7" fillOpacity="0.35" stroke="#1C1F24" strokeWidth="2.4" />
    <circle cx="72" cy="36" r="15.5" fill="none" stroke="#C89223" strokeWidth="2" />
    <path d="M58 49l-14 14" stroke="#854D0E" strokeWidth="5.2" strokeLinecap="round" />
    <path d="M58 49l-14 14" stroke="#C89223" strokeWidth="2.4" strokeLinecap="round" />
    {/* Sparkle rays */}
    {clearedCount > 0 && (
      <g stroke="#C89223" strokeWidth="1.8" strokeLinecap="round">
        <line x1="97" y1="14" x2="103" y2="10" />
        <line x1="101" y1="26" x2="108" y2="25" />
        <line x1="65" y1="12" x2="62" y2="6" />
      </g>
    )}
  </svg>
);

const SHORT_PACK_LABEL: Record<string, string> = {
  'agency-m1': '내가 풀고 싶은 탐구 질문 정하기',
  'agency-m3': '이해 안 되는 부분 내 말로 고쳐 쓰기',
  'agency-m5': '내 주장과 순서 직접 다듬어 완성하기',
};

export const ValueMissionView: React.FC<ValueMissionViewProps> = ({
  value,
  descriptionText,
  step,
  isEarned,
  isCompleted,
  pledgeCount,
  checkedPledgeCount,
  onCompleteMission,
  onSelectStage,
}) => {
  const correctIds = useMemo(
    () => step.options.filter((o) => o.isCorrect).map((o) => o.id),
    [step.options]
  );

  // Backpack state (Agency)
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    isCompleted ? correctIds : []
  );
  const [rejectedId, setRejectedId] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Dilemmas state (Purposefulness)
  const scenes = step.scenes ?? [];
  const [clearedSceneIds, setClearedSceneIds] = useState<string[]>(() =>
    isCompleted ? scenes.map((s) => s.id) : []
  );
  const [rejectedChoiceId, setRejectedChoiceId] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<{
    tone: 'error' | 'success';
    message: string;
    shakeId?: string;
    tick: number;
  } | null>(null);
  const [localDone, setLocalDone] = useState<boolean>(isCompleted);

  const handleReset = () => {
    setSelectedIds([]);
    setRejectedId(null);
    setClearedSceneIds([]);
    setRejectedChoiceId(null);
    setFeedback(null);
    setLocalDone(false);
  };

  // --- Agency (Backpack) Handler ---
  const handleTapBackpackCard = (option: MissionOption) => {
    if (selectedIds.includes(option.id)) return;

    if (!option.isCorrect) {
      setRejectedId(option.id);
      setFeedback({
        tone: 'error',
        message:
          option.wrongFeedback ||
          '이 행동은 주도성이 부족해요. 다른 행동을 골라 보세요.',
        shakeId: option.id,
        tick: Date.now(),
      });
      return;
    }

    setRejectedId(null);
    const next = [...selectedIds, option.id];
    setSelectedIds(next);

    if (next.length >= correctIds.length) {
      setLocalDone(true);
      setFeedback({
        tone: 'success',
        message: '참 잘했어요! 주도성을 지키는 3가지 행동을 모두 가방에 담았습니다.',
        tick: Date.now(),
      });
      onCompleteMission();
    } else {
      const remaining = correctIds.length - next.length;
      setFeedback({
        tone: 'success',
        message: `좋아요! 가방에 담았어요. ${remaining}개 더 골라 보세요.`,
        tick: Date.now(),
      });
    }
  };

  // --- Purposefulness (Classroom Dilemmas) Handler ---
  const activeSceneIndex = scenes.findIndex((s) => !clearedSceneIds.includes(s.id));
  const activeScene = activeSceneIndex >= 0 ? scenes[activeSceneIndex] : null;

  const handleTapSceneChoice = (choice: MissionSceneChoice) => {
    if (!activeScene) return;

    if (!choice.isCorrect) {
      setRejectedChoiceId(choice.id);
      setFeedback({
        tone: 'error',
        message:
          choice.wrongFeedback ||
          '이 선택은 수업 목표에서 벗어날 수 있어요. 다른 선택을 살펴보세요.',
        shakeId: choice.id,
        tick: Date.now(),
      });
      return;
    }

    setRejectedChoiceId(null);
    const nextCleared = [...clearedSceneIds, activeScene.id];
    setClearedSceneIds(nextCleared);

    if (nextCleared.length >= scenes.length) {
      setLocalDone(true);
      setFeedback({
        tone: 'success',
        message: '참 잘했어요! 4가지 수업 상황 모두에서 내 배움에 맞는 활용을 골랐습니다.',
        tick: Date.now(),
      });
      onCompleteMission();
    } else {
      setFeedback({
        tone: 'success',
        message: `정확해요! "${activeScene.boardBadge}" 기준으로 잘 선택했어요.`,
        tick: Date.now(),
      });
    }
  };

  const progressText =
    step.missionKind === 'dilemmas'
      ? `상황 ${clearedSceneIds.length}/${scenes.length}`
      : `가방 ${selectedIds.length}/${correctIds.length}`;

  return (
    /* Exact 50/50 2-column grid with lg:gap-12 so BookSpread's center spine (left-1/2) sits strictly inside the empty center gutter */
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-stretch">
      {/* =================================================================== */}
      {/* LEFT PAGE: Value Identity + Core Value Desc + Visual Mission Stage  */}
      {/* =================================================================== */}
      <div className="flex flex-col gap-2.5 justify-between">
        {/* Value Header + Compact Description */}
        <div className="flex items-center justify-between gap-3 pb-2 border-b border-dashed border-zinc-300">
          <div className="min-w-0">
            <p
              className="font-mono-meta text-[11px] font-semibold"
              style={{ color: value.accentColor }}
            >
              0{value.order} · {value.code}
            </p>
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1C1F24]">
                {value.name}
              </h2>
              <span className="text-xs text-zinc-600">{value.subtitle}</span>
            </div>
          </div>
          <div className="shrink-0">
            <BadgeSlot value={value} earned={isEarned} size="xs" showLabel={false} />
          </div>
        </div>

        <div className="relative rounded-md border border-zinc-300 bg-[#FAF8F3] px-3.5 py-2 shadow-2xs">
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-2 left-5 h-3.5 w-14 -rotate-1 rounded-[1px]"
          />
          <p className="font-mono-meta text-[10px] text-zinc-500">
            핵심 가치 · {value.name}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#1C1F24] leading-snug text-pretty-ko">
            {descriptionText.replace(/\n/g, ' ')}
          </p>
        </div>

        {/* LEFT VISUAL STAGE FOR MISSION 1: BACKPACK (주도성) */}
        {step.missionKind === 'backpack' && (
          <div className="relative flex-1 rounded-md border border-zinc-300 bg-[#FAF8F3] p-3 flex flex-col items-center justify-between gap-2">
            <p className="text-xs font-medium text-zinc-600 text-center text-pretty-ko">
              {step.situationText}
            </p>

            <motion.div
              key={`pack-anim-${selectedIds.length}`}
              animate={
                localDone
                  ? { scale: [1, 1.05, 1] }
                  : selectedIds.length > 0
                    ? { y: [0, -6, 0], scale: [1, 1.03, 1] }
                    : { y: 0 }
              }
              transition={{ duration: 0.35 }}
              className="relative flex items-center justify-center w-full"
            >
              {!imgFailed ? (
                <img
                  src={step.illustrationUrl}
                  alt="내 탐구 가방 일러스트"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-32 sm:h-36 w-auto object-contain mix-blend-multiply select-none"
                />
              ) : (
                <div className="h-32 w-44 rounded-md border border-dashed border-zinc-300 bg-[#F4F1EA] flex flex-col items-center justify-center gap-1 text-zinc-500">
                  <Backpack className="h-9 w-9" />
                  <span className="text-xs font-medium">내 탐구 가방</span>
                </div>
              )}

              {selectedIds.length > 0 && !localDone && (
                <motion.div
                  key={`praise-${selectedIds.length}`}
                  initial={{ scale: 0.7, opacity: 0, y: 6 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute top-0 right-2 sm:right-5 rounded-sm border bg-white/95 px-2 py-0.5 text-[11px] font-bold shadow-xs"
                  style={{
                    borderColor: value.accentBorder,
                    color: value.accentColor,
                  }}
                >
                  쏙! ({selectedIds.length}/3)
                </motion.div>
              )}

              {localDone && (
                <motion.div
                  initial={{ scale: 1.5, opacity: 0, rotate: -10 }}
                  animate={{ scale: 1, opacity: 1, rotate: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-1 right-2 sm:right-4 rounded-sm border-2 border-dashed bg-white/95 px-2.5 py-1 shadow-sm flex items-center gap-1"
                  style={{
                    borderColor: value.accentColor,
                    color: value.accentColor,
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="text-xs font-bold">미션 완료!</span>
                </motion.div>
              )}
            </motion.div>

            {/* 3 Visual Backpack Slots */}
            <div className="w-full grid grid-cols-3 gap-2 pt-1.5 border-t border-dashed border-zinc-300">
              {[0, 1, 2].map((slotIdx) => {
                const packedId = selectedIds[slotIdx];
                const packedOpt = step.options.find((o) => o.id === packedId);
                return (
                  <motion.div
                    key={packedId || `empty-${slotIdx}`}
                    initial={packedOpt ? { scale: 0.8, opacity: 0 } : false}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className={`min-h-[48px] rounded-sm px-1.5 py-1 flex flex-col items-center justify-center text-center transition-colors ${
                      packedOpt
                        ? 'bg-white border-2 shadow-2xs'
                        : 'border border-dashed border-zinc-300 bg-[#F4F1EA]/70 text-zinc-400'
                    }`}
                    style={packedOpt ? { borderColor: value.accentColor } : undefined}
                  >
                    {packedOpt ? (
                      <>
                        <span
                          className="inline-flex items-center gap-0.5 text-[10px] font-bold"
                          style={{ color: value.accentColor }}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                          담김 {slotIdx + 1}
                        </span>
                        <span className="mt-0.5 text-[11px] font-semibold text-[#1C1F24] leading-tight line-clamp-2 text-pretty-ko">
                          {SHORT_PACK_LABEL[packedOpt.id] ?? packedOpt.text}
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] font-medium">
                        가방 칸 {slotIdx + 1}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* LEFT VISUAL STAGE FOR MISSION 2: PURPOSEFULNESS LEARNING BOARD (합목적성) */}
        {step.missionKind === 'dilemmas' && (
          <div className="relative flex-1 rounded-md border border-zinc-300 bg-[#FAF8F3] p-3 flex flex-col justify-between gap-2.5">
            {/* Top Illustrated Board Header */}
            <div className="flex items-center gap-3 rounded-sm border border-[#EBD399]/80 bg-[#FCF5E3]/65 px-3 py-2">
              <PurposeLensHeaderArt
                clearedCount={clearedSceneIds.length}
                totalCount={scenes.length}
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono-meta text-[11px] font-bold text-[#9C6E12]">
                  수업 목표 점검 보드 · {clearedSceneIds.length}/{scenes.length}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#1C1F24] leading-snug text-pretty-ko">
                  {step.situationText}
                </p>
              </div>
            </div>

            {/* 2x2 Classroom Milestone Cards */}
            <div className="grid grid-cols-2 gap-2 flex-1">
              {scenes.map((scene, idx) => {
                const cleared = clearedSceneIds.includes(scene.id);
                const isCurrent = activeScene?.id === scene.id;

                return (
                  <motion.div
                    key={`${scene.id}-${cleared ? 'done' : 'wait'}`}
                    initial={cleared ? { scale: 0.9, opacity: 0.6 } : false}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                    className={`rounded-md px-2.5 py-2 flex flex-col justify-between gap-1 border-2 transition-colors ${
                      cleared
                        ? 'bg-white shadow-2xs'
                        : isCurrent
                          ? 'bg-[#FFFDF8] border-dashed'
                          : 'bg-[#F4F1EA]/75 border-dashed border-zinc-300 text-zinc-400'
                    }`}
                    style={
                      cleared
                        ? { borderColor: value.accentColor }
                        : isCurrent
                          ? { borderColor: value.accentBorder }
                          : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className="font-mono-meta text-[10px] font-bold"
                        style={
                          cleared || isCurrent
                            ? { color: value.accentColor }
                            : undefined
                        }
                      >
                        {scene.phaseLabel.split(' · ').slice(0, 2).join(' · ')}
                      </span>

                      {cleared ? (
                        <span
                          className="h-4 w-4 rounded-full flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: value.accentColor }}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                      ) : isCurrent ? (
                        <span
                          className="px-1.5 py-0.5 rounded-sm text-[9px] font-bold"
                          style={{
                            backgroundColor: value.accentSoftBg,
                            color: value.accentColor,
                          }}
                        >
                          진행 중
                        </span>
                      ) : (
                        <span className="text-[10px] text-zinc-400">
                          {idx + 1}단계
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs font-bold leading-snug text-pretty-ko ${
                        cleared
                          ? 'text-[#1C1F24]'
                          : isCurrent
                            ? 'text-zinc-600'
                            : 'text-zinc-400'
                      }`}
                    >
                      {cleared
                        ? scene.boardBadge
                        : isCurrent
                          ? '오른쪽에서 알맞은 선택 고르기'
                          : '이전 단계 완료 후 열림'}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* RIGHT PAGE: 2-Stage Switcher + 1-Sentence Direction + Play Controls */}
      {/* =================================================================== */}
      <div className="flex flex-col justify-between gap-2.5">
        {/* Compact 2-Stage Stepper + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-md bg-[#EAE4D7] p-1">
            <button
              type="button"
              onClick={() => onSelectStage('mission')}
              className="px-2.5 py-1 rounded-sm bg-white text-[#1C1F24] text-xs font-semibold shadow-2xs whitespace-nowrap cursor-pointer"
            >
              1. 상황 미션 {isCompleted ? '✓' : ''}
            </button>
            <button
              type="button"
              disabled={!isCompleted}
              onClick={() => onSelectStage('pledges')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-xs font-semibold whitespace-nowrap ${
                isCompleted
                  ? 'text-zinc-600 hover:text-[#1C1F24] cursor-pointer'
                  : 'text-zinc-400 cursor-not-allowed'
              }`}
            >
              {!isCompleted && <Lock className="h-3 w-3" />}
              <span>2. 실천 약속 ({checkedPledgeCount}/{pledgeCount})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span
              className="font-mono-meta text-xs font-bold whitespace-nowrap"
              style={{ color: value.accentColor }}
            >
              {progressText}
            </span>
            {(localDone || selectedIds.length > 0 || clearedSceneIds.length > 0) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 min-h-[30px] px-2 py-0.5 rounded-sm border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-700 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>다시</span>
              </button>
            )}
          </div>
        </div>

        {/* Crystal-Clear 1-Sentence Direction Bar */}
        <div
          className="rounded-md border-2 px-3.5 py-2 flex items-center gap-2.5 shadow-2xs"
          style={{
            backgroundColor: value.accentSoftBg,
            borderColor: value.accentColor,
          }}
        >
          <span
            className="shrink-0 px-2 py-0.5 rounded-sm text-xs font-bold text-white whitespace-nowrap"
            style={{ backgroundColor: value.accentColor }}
          >
            할 일
          </span>
          <p className="text-sm sm:text-[15px] font-bold text-[#1C1F24] leading-snug text-pretty-ko">
            {step.guideText}
          </p>
        </div>

        {/* RIGHT INTERACTION FOR MISSION 1: BACKPACK (5 Tappable Cards) */}
        {step.missionKind === 'backpack' && (
          <div className="flex flex-col gap-1.5">
            {step.options.map((opt) => {
              const chosen = selectedIds.includes(opt.id);
              const isRejected = rejectedId === opt.id;
              const isShaking = feedback?.shakeId === opt.id;

              return (
                <motion.button
                  key={`${opt.id}-${isShaking ? feedback?.tick : 'idle'}`}
                  type="button"
                  onClick={() => handleTapBackpackCard(opt)}
                  animate={
                    isShaking
                      ? { x: [0, -6, 6, -4, 4, 0] }
                      : chosen
                        ? { scale: [1, 0.98, 1.01, 1] }
                        : { x: 0, scale: 1 }
                  }
                  transition={{ duration: 0.28 }}
                  className={`w-full min-h-[48px] text-left rounded-md border-2 px-3 py-1.5 flex items-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273668] ${
                    chosen
                      ? 'shadow-xs'
                      : isRejected
                        ? 'bg-[#FDF0ED] border-[#CC5B45]'
                        : 'bg-white border-zinc-300 hover:border-[#4B5BF5]/60 hover:bg-[#FAF8F3]'
                  }`}
                  style={
                    chosen
                      ? {
                          backgroundColor: value.accentSoftBg,
                          borderColor: value.accentColor,
                        }
                      : undefined
                  }
                >
                  <OptionStationeryArt optionId={opt.id} />

                  <span className="flex-1 min-w-0 text-[13.5px] sm:text-sm font-semibold leading-snug text-[#1C1F24] text-pretty-ko">
                    {opt.text}
                  </span>

                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-sm text-xs font-bold whitespace-nowrap border ${
                      chosen
                        ? 'text-white border-transparent'
                        : isRejected
                          ? 'bg-white text-[#B43B28] border-[#E7B5AA]'
                          : 'bg-[#F4F1EA] text-[#273668] border-zinc-300'
                    }`}
                    style={
                      chosen
                        ? { backgroundColor: value.accentColor }
                        : undefined
                    }
                  >
                    {chosen ? '담김 ✓' : isRejected ? '다시 확인' : '담기'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* RIGHT INTERACTION FOR MISSION 2: CLASSROOM DILEMMAS (Active Scene + 2 Choices) */}
        {step.missionKind === 'dilemmas' && (
          <div className="flex-1 flex flex-col justify-center gap-2.5">
            {activeScene ? (
              <>
                {/* Classroom Situation Header Card */}
                <motion.div
                  key={activeScene.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-md border border-zinc-300 bg-white px-4 py-3 flex items-center gap-3.5 shadow-2xs"
                >
                  <PurposeSceneArt sceneId={activeScene.id} />
                  <div className="min-w-0 flex-1">
                    <span
                      className="font-mono-meta text-[11px] font-bold"
                      style={{ color: value.accentColor }}
                    >
                      상황 {activeSceneIndex + 1}/{scenes.length} · {activeScene.phaseLabel}
                    </span>
                    <p className="mt-1 text-[15px] sm:text-base font-bold leading-snug text-[#1C1F24] text-pretty-ko">
                      {activeScene.situationText}
                    </p>
                  </div>
                </motion.div>

                {/* Two Realistic High-School Choices (A vs B) */}
                <div className="flex flex-col gap-2">
                  {activeScene.choices.map((choice, idx) => {
                    const isRejected = rejectedChoiceId === choice.id;
                    const isShaking = feedback?.shakeId === choice.id;
                    const choiceLabel = idx === 0 ? '선택 A' : '선택 B';

                    return (
                      <motion.button
                        key={`${choice.id}-${isShaking ? feedback?.tick : 'idle'}`}
                        type="button"
                        onClick={() => handleTapSceneChoice(choice)}
                        animate={
                          isShaking
                            ? { x: [0, -6, 6, -4, 4, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.28 }}
                        className={`w-full min-h-[60px] text-left rounded-md border-2 px-3.5 py-2.5 flex items-center gap-3 transition-colors cursor-pointer active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273668] ${
                          isRejected
                            ? 'bg-[#FDF0ED] border-[#CC5B45]'
                            : 'bg-white border-zinc-300 hover:border-[#C89223] hover:bg-[#FCF5E3]/55'
                        }`}
                      >
                        <span
                          className={`shrink-0 px-2 py-1 rounded-sm font-mono-meta text-xs font-bold whitespace-nowrap border ${
                            isRejected
                              ? 'bg-white text-[#B43B28] border-[#E7B5AA]'
                              : 'bg-[#F4F1EA] text-[#1C1F24] border-zinc-300'
                          }`}
                        >
                          {choiceLabel}
                        </span>

                        <span className="flex-1 min-w-0 text-sm sm:text-[15px] font-semibold leading-snug text-[#1C1F24] text-pretty-ko">
                          {choice.text}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div
                className="rounded-md border-2 p-5 text-center flex flex-col items-center gap-2"
                style={{
                  backgroundColor: value.accentSoftBg,
                  borderColor: value.accentColor,
                }}
              >
                <Sparkles className="h-7 w-7" style={{ color: value.accentColor }} />
                <p className="text-base font-bold text-[#1C1F24] text-pretty-ko">
                  4가지 수업 상황에서 모두 내 배움에 맞는 활용을 골랐어요!
                </p>
                <p className="text-xs text-zinc-600">
                  이제 아래 버튼을 눌러 합목적성 실천 약속을 확인해 보세요.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Instant Feedback Zone */}
        <div aria-live="polite" className="min-h-[40px] flex items-center">
          {feedback ? (
            <motion.div
              key={feedback.tick}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`w-full rounded-md px-3 py-1.5 text-xs sm:text-[13px] font-medium leading-snug flex items-start gap-2 text-pretty-ko ${
                feedback.tone === 'error'
                  ? 'bg-[#FDF0ED] border border-[#E7B5AA] text-[#9E3524]'
                  : 'bg-[#EEF6F1] border border-[#B5DAC3] text-[#1F5439]'
              }`}
            >
              {feedback.tone === 'error' ? (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              ) : localDone ? (
                <Sparkles className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <span>{feedback.message}</span>
            </motion.div>
          ) : (
            <p className="w-full text-center text-xs text-zinc-500 text-pretty-ko">
              {step.directionHint}
            </p>
          )}
        </div>

        {/* Next Step CTA (Unlocks Pledge Step) */}
        <button
          type="button"
          disabled={!localDone}
          onClick={() => onSelectStage('pledges')}
          className={`w-full min-h-[44px] px-5 py-2 rounded-md font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
            localDone
              ? 'text-white shadow-md active:scale-[0.98] cursor-pointer'
              : 'bg-zinc-200 text-zinc-500 cursor-not-allowed'
          }`}
          style={localDone ? { backgroundColor: value.accentColor } : undefined}
        >
          <span>
            {localDone
              ? '실천 약속 체크하러 가기'
              : step.missionKind === 'dilemmas'
                ? `수업 상황을 모두 선택해 주세요 (${clearedSceneIds.length}/${scenes.length})`
                : `올바른 행동 3개를 담아 주세요 (${selectedIds.length}/3)`}
          </span>
          {localDone && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
