import React, { useState } from 'react';
import { Award, Check, ArrowLeft, Sparkles } from 'lucide-react';
import {
  CoreValueConfig,
  MissionStepData,
  ValueStep,
  getValuePledgeItems,
} from '../data/pledgeContent';
import { BadgeSlot } from './BadgeSlot';
import { ValueMissionView } from './ValueMissionView';

interface ValueDetailViewProps {
  value: CoreValueConfig;
  checkedPledgeIds: Record<string, boolean>;
  isMissionCompleted: boolean;
  isEarned: boolean;
  onCompleteMission: () => void;
  onTogglePledge: (pledgeId: string) => void;
  onClaimBadge: () => void;
  onBackToMap: () => void;
}

export const ValueDetailView: React.FC<ValueDetailViewProps> = ({
  value,
  checkedPledgeIds,
  isMissionCompleted,
  isEarned,
  onCompleteMission,
  onTogglePledge,
  onClaimBadge,
  onBackToMap,
}) => {
  const descriptionStep = value.steps.find((s) => s.type === 'description');
  const missionStep = value.steps.find(
    (s): s is MissionStepData => s.type === 'mission'
  );
  const pledgeItems = getValuePledgeItems(value);
  const checkedCount = pledgeItems.filter((item) => checkedPledgeIds[item.id]).length;
  const hasMission = Boolean(missionStep);
  const allChecked =
    (!hasMission || isMissionCompleted) &&
    pledgeItems.length > 0 &&
    checkedCount === pledgeItems.length;

  // If this value has a mission, start on 'mission' stage (unless already earned)
  const [stage, setStage] = useState<'mission' | 'pledges'>(() =>
    hasMission && !isEarned ? 'mission' : 'pledges'
  );

  // =========================================================================
  // CASE A: Value WITH Situation Mission (주도성, 합목적성)
  // Strict 50/50 2-page spread so nothing crosses BookSpread's center spine!
  // =========================================================================
  if (missionStep) {
    if (stage === 'mission') {
      return (
        <ValueMissionView
          value={value}
          descriptionText={
            descriptionStep && 'content' in descriptionStep
              ? descriptionStep.content
              : ''
          }
          step={missionStep}
          isEarned={isEarned}
          isCompleted={isMissionCompleted}
          pledgeCount={pledgeItems.length}
          checkedPledgeCount={checkedCount}
          onCompleteMission={onCompleteMission}
          onSelectStage={setStage}
        />
      );
    }

    // Stage 2: Pledges + Claim Badge (also strict 50/50 2-column grid!)
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start">
        {/* Left Page: Value Header, Description, and Completed Mission Summary */}
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4 pb-3 border-b border-dashed border-zinc-300">
            <div>
              <p className="font-mono-meta text-xs font-medium" style={{ color: value.accentColor }}>
                0{value.order} · {value.code}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1C1F24] mt-0.5">
                {value.name}
              </h2>
              <p className="text-sm text-zinc-600 mt-0.5 text-pretty-ko">{value.subtitle}</p>
            </div>

            <div className="shrink-0">
              <BadgeSlot value={value} earned={isEarned} size="md" showLabel={false} />
            </div>
          </div>

          {descriptionStep && 'content' in descriptionStep && (
            <section className="relative rounded-md border border-zinc-300 bg-[#FAF8F3] p-4 shadow-2xs">
              <span
                aria-hidden="true"
                className="washi-tape pointer-events-none absolute -top-2.5 left-6 h-4 w-16 -rotate-1 rounded-[1px]"
              />
              <p className="font-mono-meta text-[11px] text-zinc-500">
                STEP 01 · {descriptionStep.stepTitle}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#1C1F24] whitespace-pre-line text-pretty-ko">
                {descriptionStep.content}
              </p>
            </section>
          )}

          <section
            className="rounded-md border p-4 flex flex-col gap-2.5"
            style={{
              backgroundColor: value.accentSoftBg,
              borderColor: value.accentBorder,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-bold"
                style={{ color: value.accentColor }}
              >
                STEP 02 · 상황 미션 완료 ✓
              </span>
              <button
                type="button"
                onClick={() => setStage('mission')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-700 cursor-pointer"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>미션 다시 보기</span>
              </button>
            </div>

            <ul className="flex flex-col gap-1.5">
              {(missionStep.missionKind === 'dilemmas' && missionStep.scenes
                ? missionStep.scenes
                    .map((scene) => scene.choices.find((c) => c.isCorrect))
                    .filter((c): c is NonNullable<typeof c> => Boolean(c))
                : missionStep.options.filter((o) => o.isCorrect)
              ).map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#1C1F24]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 mt-0.5 stroke-[3]"
                    style={{ color: value.accentColor }}
                  />
                  <span className="leading-snug text-pretty-ko">{item.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Page: 2-Stage Switcher + 3 Pledges + Claim Badge CTA */}
        <div className="flex flex-col gap-4 justify-between h-full">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 rounded-md bg-[#EAE4D7] p-1">
              <button
                type="button"
                onClick={() => setStage('mission')}
                className="px-2.5 py-1 rounded-sm text-xs font-semibold text-zinc-600 hover:text-[#1C1F24] whitespace-nowrap cursor-pointer"
              >
                1. 상황 미션 ✓
              </button>
              <button
                type="button"
                onClick={() => setStage('pledges')}
                className="px-2.5 py-1 rounded-sm bg-white text-[#1C1F24] text-xs font-semibold shadow-2xs whitespace-nowrap cursor-pointer"
              >
                2. 실천 약속 ({checkedCount}/{pledgeItems.length})
              </button>
            </div>
          </div>

          <section className="flex flex-col gap-3">
            <div className="flex items-end justify-between gap-2 pb-1.5 border-b border-dashed border-zinc-300">
              <div>
                <p className="font-mono-meta text-[11px] text-zinc-500">
                  STEP 03 · 실천 약속 체크
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
                  아래 약속 3가지를 모두 확인하고 터치해 주세요.
                </p>
              </div>
              <span
                className="font-mono-meta text-xs font-semibold whitespace-nowrap shrink-0"
                style={{ color: allChecked ? value.accentColor : '#52525B' }}
              >
                {checkedCount}/{pledgeItems.length} 완료
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {pledgeItems.map((item, idx) => {
                const checked = Boolean(checkedPledgeIds[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onTogglePledge(item.id)}
                    className={`group w-full min-h-[54px] text-left rounded-md border-2 px-4 py-2.5 flex items-start gap-3 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273668] ${
                      checked
                        ? 'bg-white shadow-sm'
                        : 'bg-[#FAF8F3] border-zinc-300 hover:border-zinc-400 hover:bg-white'
                    }`}
                    style={
                      checked
                        ? {
                            borderColor: value.accentColor,
                            backgroundColor: value.accentSoftBg,
                          }
                        : undefined
                    }
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border-2 transition-colors ${
                        checked
                          ? 'text-white'
                          : 'border-zinc-400 bg-white group-hover:border-zinc-500'
                      }`}
                      style={
                        checked
                          ? {
                              backgroundColor: value.accentColor,
                              borderColor: value.accentColor,
                            }
                          : undefined
                      }
                    >
                      {checked && <Check className="h-4 w-4 stroke-[3]" />}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-meta text-[11px] text-zinc-500">
                          약속 {String(idx + 1).padStart(2, '0')}
                        </span>
                        {item.sourceNote && (
                          <>
                            <span className="text-zinc-300">·</span>
                            <span className="font-mono-meta text-[11px] text-zinc-500">
                              {item.sourceNote}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm sm:text-[15px] font-medium leading-snug text-[#1C1F24] text-pretty-ko">
                        {item.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="pt-2 border-t border-dashed border-zinc-300 flex flex-col gap-2">
            {!isEarned ? (
              <>
                <button
                  type="button"
                  disabled={!allChecked}
                  onClick={onClaimBadge}
                  className={`w-full min-h-[46px] px-6 py-2.5 rounded-md font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
                    allChecked
                      ? 'text-white shadow-md active:scale-[0.98] cursor-pointer'
                      : 'bg-zinc-300/80 text-zinc-500 cursor-not-allowed'
                  }`}
                  style={allChecked ? { backgroundColor: value.accentColor } : undefined}
                >
                  <Award className="h-5 w-5" />
                  <span>{value.badgeName} 받기</span>
                </button>
                {!allChecked && (
                  <p className="text-center text-xs text-zinc-600">
                    약속 {pledgeItems.length}개를 모두 체크해야 배지가 열립니다.
                  </p>
                )}
              </>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onClaimBadge}
                  className="flex-1 min-h-[46px] px-4 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-sm font-semibold text-[#1C1F24] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" style={{ color: value.accentColor }} />
                  <span>배지 다시 보기</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="flex-1 min-h-[46px] px-5 py-2 rounded-md bg-[#273668] hover:bg-[#1C284F] text-sm font-semibold text-[#F4F1EA] flex items-center justify-center cursor-pointer"
                >
                  탐험 지도로 돌아가기
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // CASE B: Standard Value WITHOUT Mission (포용성, 안전성, 투명성)
  // =========================================================================
  const pledgesStepIndex = value.steps.findIndex((s) => s.type === 'pledges');
  const leftSteps =
    pledgesStepIndex === -1 ? value.steps : value.steps.slice(0, pledgesStepIndex);
  const rightSteps =
    pledgesStepIndex === -1 ? [] : value.steps.slice(pledgesStepIndex);

  const renderStandardStep = (step: ValueStep, stepIdx: number) => {
    const stepNumber = String(stepIdx + 1).padStart(2, '0');

    if (step.type === 'description' || step.type === 'note') {
      return (
        <section
          key={step.id}
          className="relative rounded-md border border-zinc-300 bg-[#FAF8F3] p-5 shadow-xs"
        >
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-2.5 left-6 h-4 w-16 -rotate-1 rounded-[1px]"
          />
          <p className="font-mono-meta text-[11px] text-zinc-500">
            STEP {stepNumber} · {step.stepTitle}
          </p>
          <p className="mt-2.5 text-base font-medium leading-relaxed text-[#1C1F24] whitespace-pre-line text-pretty-ko">
            {step.content}
          </p>
        </section>
      );
    }

    if (step.type !== 'pledges') return null;

    return (
      <section key={step.id} className="flex flex-col gap-3.5">
        <div className="flex items-end justify-between gap-2 pb-1 border-b border-dashed border-zinc-300">
          <div>
            <p className="font-mono-meta text-[11px] text-zinc-500">
              STEP {stepNumber} · {step.stepTitle}
            </p>
            {step.guideText && (
              <p className="text-xs sm:text-sm text-zinc-600 mt-1 whitespace-pre-line text-pretty-ko">
                {step.guideText}
              </p>
            )}
          </div>
          <span
            className="font-mono-meta text-xs font-semibold whitespace-nowrap shrink-0"
            style={{ color: allChecked ? value.accentColor : '#52525B' }}
          >
            {checkedCount}/{step.items.length} 완료
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {step.items.map((item, idx) => {
            const checked = Boolean(checkedPledgeIds[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onTogglePledge(item.id)}
                className={`group w-full min-h-[58px] text-left rounded-md border-2 px-4 py-3 flex items-start gap-3.5 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273668] ${
                  checked
                    ? 'bg-white shadow-sm'
                    : 'bg-[#FAF8F3] border-zinc-300 hover:border-zinc-400 hover:bg-white'
                }`}
                style={
                  checked
                    ? {
                        borderColor: value.accentColor,
                        backgroundColor: value.accentSoftBg,
                      }
                    : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border-2 transition-colors ${
                    checked
                      ? 'text-white'
                      : 'border-zinc-400 bg-white group-hover:border-zinc-500'
                  }`}
                  style={
                    checked
                      ? {
                          backgroundColor: value.accentColor,
                          borderColor: value.accentColor,
                        }
                      : undefined
                  }
                >
                  {checked && <Check className="h-4 w-4 stroke-[3]" />}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-meta text-[11px] text-zinc-500">
                      약속 {String(idx + 1).padStart(2, '0')}
                    </span>
                    {item.sourceNote && (
                      <>
                        <span className="text-zinc-300">·</span>
                        <span className="font-mono-meta text-[11px] text-zinc-500">
                          {item.sourceNote}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-sm sm:text-[15px] font-medium leading-relaxed text-[#1C1F24] text-pretty-ko">
                    {item.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start">
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-dashed border-zinc-300">
          <div>
            <p className="font-mono-meta text-xs font-medium" style={{ color: value.accentColor }}>
              0{value.order} · {value.code}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1C1F24] mt-1">
              {value.name}
            </h2>
            <p className="text-sm text-zinc-600 mt-1 text-pretty-ko">{value.subtitle}</p>
          </div>

          <div className="shrink-0">
            <BadgeSlot value={value} earned={isEarned} size="md" showLabel={false} />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {leftSteps.map((step, idx) => renderStandardStep(step, idx))}
        </div>
      </div>

      <div className="flex flex-col gap-5 justify-between h-full">
        <div className="flex flex-col gap-4">
          {rightSteps.map((step, idx) =>
            renderStandardStep(step, leftSteps.length + idx)
          )}
        </div>

        <div className="pt-3 border-t border-dashed border-zinc-300 flex flex-col gap-2.5">
          {!isEarned ? (
            <>
              <button
                type="button"
                disabled={!allChecked}
                onClick={onClaimBadge}
                className={`w-full min-h-[48px] px-6 py-2.5 rounded-md font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${
                  allChecked
                    ? 'text-white shadow-md active:scale-[0.98] cursor-pointer'
                    : 'bg-zinc-300/80 text-zinc-500 cursor-not-allowed'
                }`}
                style={allChecked ? { backgroundColor: value.accentColor } : undefined}
              >
                <Award className="h-5 w-5" />
                <span>{value.badgeName} 받기</span>
              </button>
              {!allChecked && (
                <p className="text-center text-xs text-zinc-600">
                  약속 {pledgeItems.length}개를 모두 체크해야 배지가 열립니다.
                </p>
              )}
            </>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={onClaimBadge}
                className="flex-1 min-h-[46px] px-4 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-sm font-semibold text-[#1C1F24] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" style={{ color: value.accentColor }} />
                <span>배지 다시 보기</span>
              </button>
              <button
                type="button"
                onClick={onBackToMap}
                className="flex-1 min-h-[46px] px-5 py-2 rounded-md bg-[#273668] hover:bg-[#1C284F] text-sm font-semibold text-[#F4F1EA] flex items-center justify-center cursor-pointer"
              >
                탐험 지도로 돌아가기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
