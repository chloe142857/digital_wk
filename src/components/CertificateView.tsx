import React, { useState } from 'react';
import { Check, Download, Edit3, RotateCcw } from 'lucide-react';
import {
  CoreValueConfig,
  SchoolInfo,
  formatKoreanDate,
  getValuePledgeItems,
} from '../data/pledgeContent';
import { exportCertificatePng } from '../utils/pledgePngExporter';
import { BadgeSlot, CrestSlot } from './BadgeSlot';
import { StudentInfo } from './SignatureFormView';

interface CertificateViewProps {
  school: SchoolInfo;
  values: CoreValueConfig[];
  checkedPledgeIds: Record<string, boolean>;
  studentInfo: StudentInfo;
  signatureDataUrl: string;
  onEditInfo: () => void;
  onRestart: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  school,
  values,
  checkedPledgeIds,
  studentInfo,
  signatureDataUrl,
  onEditInfo,
  onRestart,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadedOnce, setDownloadedOnce] = useState(false);
  const [exportError, setExportError] = useState('');

  const todayStr = formatKoreanDate(new Date());

  const handleDownloadPng = async () => {
    setIsExporting(true);
    setExportError('');
    try {
      await exportCertificatePng({
        school,
        values,
        checkedPledgeIds,
        studentInfo,
        signatureDataUrl,
      });
      setDownloadedOnce(true);
    } catch {
      setExportError('PNG 이미지 생성 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Action Bar at Top */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-zinc-300">
        <div>
          <p className="font-mono-meta text-[11px] text-zinc-500">
            PASSPORT CERTIFICATE · {todayStr}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#1C1F24] mt-0.5">
            {school.certificateTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onEditInfo}
            className="min-h-[44px] px-3.5 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-xs sm:text-sm font-medium text-zinc-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Edit3 className="h-4 w-4" />
            <span>정보·서명 수정</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="min-h-[46px] px-5 py-2.5 rounded-md bg-[#273668] hover:bg-[#1C284F] text-[#F4F1EA] text-sm sm:text-base font-semibold inline-flex items-center gap-2 shadow-md transition-transform active:scale-[0.98] disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              {isExporting
                ? 'PNG 생성 중...'
                : downloadedOnce
                  ? 'PNG 다시 내려받기'
                  : 'PNG로 내려받기'}
            </span>
          </button>
        </div>
      </div>

      {exportError && (
        <p role="alert" className="text-sm font-medium text-[#B43B28]">
          {exportError}
        </p>
      )}

      {/* Passport Spread Certificate Preview */}
      <div className="rounded-lg border-2 border-[#273668]/25 bg-[#FAF8F3] p-5 sm:p-8 shadow-sm flex flex-col gap-6">
        {/* Certificate Top Header: Crest + School & Title + Date */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-dashed border-zinc-300">
          <div className="flex items-center gap-4">
            <CrestSlot school={school} variant="certificate" />
            <div>
              <p className="font-mono-meta text-xs text-zinc-500">
                {school.schoolName} · {school.pledgeTitle}
              </p>
              <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1C1F24] mt-0.5">
                {school.certificateTitle}
              </h3>
              <p className="text-sm font-medium text-zinc-700 mt-1">
                {studentInfo.grade}학년 {studentInfo.classNum}반 {studentInfo.studentNum}번{' '}
                <strong className="text-[#1C1F24]">{studentInfo.name}</strong>
              </p>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="font-mono-meta text-[11px] text-zinc-500">ISSUED DATE</p>
            <p className="font-mono-meta text-sm font-semibold text-[#273668] mt-0.5">
              {todayStr}
            </p>
          </div>
        </div>

        {/* Collected 5 Badges */}
        <div>
          <p className="font-mono-meta text-[11px] text-zinc-500 mb-2.5">
            모은 5대 핵심 가치 배지 (5/5)
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 justify-items-center">
            {values.map((val) => (
              <BadgeSlot key={val.id} value={val} earned size="sm" />
            ))}
          </div>
        </div>

        {/* Pledge Statement with Washi Tape */}
        <div className="relative rounded-md border border-zinc-300 bg-[#F4F1EA] p-4 sm:p-5">
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-2.5 left-6 h-4 w-16 -rotate-1 rounded-[1px]"
          />
          <p className="font-mono-meta text-[11px] text-zinc-500">다짐 문구</p>
          <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-[#1C1F24] whitespace-pre-line text-pretty-ko">
            {school.pledgeStatement}
          </p>
        </div>

        {/* Checked Pledges grouped by 5 Core Values */}
        <div>
          <p className="font-mono-meta text-[11px] text-zinc-500 mb-3">
            가치별 체크한 약속 전체
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((val, idx) => {
              const items = getValuePledgeItems(val).filter(
                (item) => checkedPledgeIds[item.id]
              );
              const spanFull = idx === values.length - 1 && values.length % 2 === 1;
              return (
                <div
                  key={val.id}
                  className={`rounded-md border bg-white/85 p-4 ${
                    spanFull ? 'md:col-span-2' : ''
                  }`}
                  style={{ borderColor: val.accentBorder }}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-dashed border-zinc-200">
                    <span className="font-serif-display text-base font-bold text-[#1C1F24]">
                      0{val.order}. {val.name}
                    </span>
                    <span
                      className="font-mono-meta text-[11px] font-semibold"
                      style={{ color: val.accentColor }}
                    >
                      {items.length}개 약속
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-start gap-2 text-sm text-[#1C1F24]">
                        <span
                          className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] text-white"
                          style={{ backgroundColor: val.accentColor }}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className="leading-snug text-pretty-ko">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Signature & Identity Block */}
        <div className="rounded-md border border-zinc-300 bg-[#F4F1EA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono-meta text-[11px] text-zinc-500">{todayStr}</span>
            <p className="font-serif-display text-lg font-bold text-[#1C1F24]">
              {school.schoolName} {studentInfo.grade}학년 {studentInfo.classNum}반{' '}
              {studentInfo.studentNum}번 {studentInfo.name}
            </p>
          </div>

          <div className="sm:w-64 rounded-md border border-zinc-300 bg-white px-3 py-2 flex flex-col">
            <span className="font-mono-meta text-[10px] text-zinc-400">서명</span>
            <img
              src={signatureDataUrl}
              alt={`${studentInfo.name} 손글씨 서명`}
              className="h-20 w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bottom Reset / Restart link */}
      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-zinc-600">
          브라우저를 닫으면 모든 입력 내용과 서명은 자동으로 사라집니다.
        </p>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md text-xs font-medium text-zinc-600 hover:text-[#1C1F24] hover:bg-black/5 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>처음으로</span>
        </button>
      </div>
    </div>
  );
};
