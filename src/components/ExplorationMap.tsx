import React from 'react';
import { ArrowRight, CheckCircle2, Lock, MapPin } from 'lucide-react';
import { CoreValueConfig, SchoolInfo, getValuePledgeItems } from '../data/pledgeContent';
import { BadgeSlot } from './BadgeSlot';

interface ExplorationMapProps {
  school: SchoolInfo;
  values: CoreValueConfig[];
  earnedBadgeIds: string[];
  checkedPledgeIds: Record<string, boolean>;
  completedMissionIds: Record<string, boolean>;
  onSelectValue: (valueId: string) => void;
  onGoToCertificateForm: () => void;
}

const TAPE_CLASSES: Record<CoreValueConfig['tapeVariant'], string> = {
  gold: 'washi-tape',
  mint: 'washi-tape-mint',
  blue: 'washi-tape-blue',
};

const ROTATE_CLASSES = [
  'lg:-rotate-1',
  'lg:rotate-1',
  'lg:-rotate-0.5',
  'lg:rotate-0.5',
  'lg:-rotate-1',
];

export const ExplorationMap: React.FC<ExplorationMapProps> = ({
  school,
  values,
  earnedBadgeIds,
  checkedPledgeIds,
  completedMissionIds,
  onSelectValue,
  onGoToCertificateForm,
}) => {
  const allEarned = earnedBadgeIds.length === values.length;
  const leftValues = values.slice(0, 3);
  const rightValues = values.slice(3);

  const renderStationCard = (val: CoreValueConfig, idx: number) => {
    const earned = earnedBadgeIds.includes(val.id);
    const hasMission = val.steps.some((s) => s.type === 'mission');
    const missionDone = Boolean(completedMissionIds[val.id]);
    const items = getValuePledgeItems(val);
    const checkedCount = items.filter((item) => checkedPledgeIds[item.id]).length;

    return (
      <button
        key={val.id}
        type="button"
        onClick={() => onSelectValue(val.id)}
        className={`group relative w-full text-left rounded-md border bg-[#FAF8F3] p-3.5 transition-all duration-200 hover:rotate-0 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273668] cursor-pointer ${
          ROTATE_CLASSES[idx % ROTATE_CLASSES.length]
        } ${
          earned
            ? 'border-zinc-300 shadow-sm'
            : 'border-zinc-300/90 shadow-xs'
        }`}
        style={earned ? { borderColor: val.accentBorder } : undefined}
      >
        {/* Washi tape collage accent */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2.5 left-6 h-4 w-16 -rotate-2 rounded-[1px] ${
            TAPE_CLASSES[val.tapeVariant]
          }`}
        />

        <div className="flex items-center gap-3">
          {/* Circular patch badge */}
          <div className="shrink-0">
            <BadgeSlot value={val} earned={earned} size="sm" showLabel={false} />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-meta text-[11px] text-zinc-500">
                0{val.order} · {val.code}
              </span>
              {earned ? (
                <span
                  className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap"
                  style={{ color: val.accentColor }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  획득 완료
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5" />
                  미완료
                </span>
              )}
            </div>

            <h3 className="font-serif-display text-lg font-bold text-[#1C1F24] mt-0.5">
              {val.name}
            </h3>
            <p className="text-xs text-zinc-600 mt-0.5 truncate">{val.subtitle}</p>

            <div className="mt-2 flex items-center justify-between border-t border-dashed border-zinc-300 pt-1.5 text-xs">
              <span className="font-mono-meta text-zinc-600">
                {hasMission
                  ? `${missionDone ? '미션 완료' : '미션 대기'} · 약속 ${checkedCount}/${items.length}`
                  : `약속 ${checkedCount}/${items.length}`}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#273668] group-hover:translate-x-0.5 transition-transform">
                {earned ? '다시 보기' : '들어가기'}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start">
      {/* Left Notebook Page: Intro + Stations 1~3 */}
      <div className="relative flex flex-col gap-3.5">
        <div className="pb-2 border-b border-dashed border-zinc-300">
          <p className="font-mono-meta text-[11px] tracking-wider text-zinc-500">
            EXPLORATION MAP · {school.schoolName}
          </p>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1C1F24] mt-0.5 [text-wrap:balance]">
            5대 핵심 가치 탐험 지도
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed whitespace-pre-line text-pretty-ko">
            {'가치 카드를 골라 설명을 읽고\n약속을 모두 체크하면 배지가 열립니다.'}
          </p>
        </div>

        {/* Dotted trail wrapper */}
        <div className="relative flex flex-col gap-3.5 pl-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 bottom-6 w-px border-l-2 border-dashed border-zinc-300"
          />
          {leftValues.map((val, idx) => renderStationCard(val, idx))}
        </div>
      </div>

      {/* Right Notebook Page: Stations 4~5 + Certificate Gate */}
      <div className="relative flex flex-col gap-3.5">
        <div className="relative flex flex-col gap-3.5 pl-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 bottom-6 w-px border-l-2 border-dashed border-zinc-300"
          />
          {rightValues.map((val, idx) => renderStationCard(val, idx + 3))}
        </div>

        {/* Diary Ticket Gate for Final Certificate */}
        <div
          className={`relative mt-2 rounded-lg border-2 p-5 transition-all ${
            allEarned
              ? 'bg-[#273668] border-[#1C284F] text-[#F4F1EA] shadow-md'
              : 'bg-[#ECE7DA] border-dashed border-zinc-400 text-zinc-700'
          }`}
        >
          {/* Decorative masking tape */}
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-2.5 right-8 h-4 w-16 rotate-2 rounded-[1px]"
          />

          <div className="flex items-start justify-between gap-3">
            <div>
              <p
                className={`font-mono-meta text-[11px] ${
                  allEarned ? 'text-[#C6D2F3]' : 'text-zinc-500'
                }`}
              >
                FINAL STEP · {earnedBadgeIds.length}/5 BADGES
              </p>
              <h3 className="font-serif-display text-lg font-bold mt-1 text-pretty-ko">
                {allEarned
                  ? '모든 배지를 모았어요!'
                  : '배지 5개를 모두 모으면 다짐서가 열려요'}
              </h3>
              <p
                className={`text-xs sm:text-sm mt-1 leading-relaxed whitespace-pre-line text-pretty-ko ${
                  allEarned ? 'text-[#DCE3F7]' : 'text-zinc-600'
                }`}
              >
                {allEarned
                  ? '학년·반·번호·이름과 손글씨 서명을 남겨\n나만의 다짐서를 완성해 보세요.'
                  : `아직 ${values.length - earnedBadgeIds.length}개의 가치 영역이 남아 있습니다.`}
              </p>
            </div>
            {!allEarned && <Lock className="h-5 w-5 text-zinc-500 shrink-0 mt-1" />}
          </div>

          <button
            type="button"
            disabled={!allEarned}
            onClick={onGoToCertificateForm}
            className={`mt-4 w-full min-h-[48px] px-5 py-3 rounded-md font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
              allEarned
                ? 'bg-[#F4F1EA] text-[#1C284F] hover:bg-white shadow-sm active:scale-[0.98] cursor-pointer'
                : 'bg-zinc-300/80 text-zinc-500 cursor-not-allowed'
            }`}
          >
            <span>다짐서 쓰러 가기</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
