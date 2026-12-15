import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eraser, PenLine } from 'lucide-react';
import { SchoolInfo } from '../data/pledgeContent';

export interface StudentInfo {
  grade: string;
  classNum: string;
  studentNum: string;
  name: string;
}

interface SignatureFormViewProps {
  school: SchoolInfo;
  studentInfo: StudentInfo;
  signatureDataUrl: string | null;
  onChangeStudentInfo: (info: StudentInfo) => void;
  onSubmitCertificate: (signatureUrl: string) => void;
}

export const SignatureFormView: React.FC<SignatureFormViewProps> = ({
  school,
  studentInfo,
  signatureDataUrl,
  onChangeStudentInfo,
  onSubmitCertificate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [hasSignature, setHasSignature] = useState(Boolean(signatureDataUrl));
  const [errorMsg, setErrorMsg] = useState('');

  // Initialize crisp canvas backing store and restore existing signature if revisiting
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(180, Math.floor(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#1C1F24';

    if (signatureDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = signatureDataUrl;
    }
  }, [signatureDataUrl]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPointerPos(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
    setHasSignature(true);
    setErrorMsg('');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const handleClearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const isFormFilled =
    studentInfo.grade.trim() !== '' &&
    studentInfo.classNum.trim() !== '' &&
    studentInfo.studentNum.trim() !== '' &&
    studentInfo.name.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormFilled) {
      setErrorMsg('학년, 반, 번호, 이름을 모두 입력해 주세요.');
      return;
    }
    if (!hasSignature || !canvasRef.current) {
      setErrorMsg('서명 칸에 손글씨로 서명해 주세요.');
      return;
    }
    const dataUrl = canvasRef.current.toDataURL('image/png');
    onSubmitCertificate(dataUrl);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start"
    >
      {/* Left Page: Student Info & Pledge Statement */}
      <div className="flex flex-col gap-5">
        <div className="pb-3 border-b border-dashed border-zinc-300">
          <p className="font-mono-meta text-[11px] text-zinc-500">
            FINAL RECORD · {school.schoolName}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#1C1F24] mt-1">
            다짐서 정보 입력
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed text-pretty-ko">
            입력한 정보와 서명은 서버나 브라우저에 저장되지 않으며, PNG 이미지 생성에만 사용됩니다.
          </p>
        </div>

        {/* Grade, Class, Number grid */}
        <div className="grid grid-cols-3 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-zinc-700">학년</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="예: 1"
              maxLength={2}
              value={studentInfo.grade}
              onChange={(e) => {
                setErrorMsg('');
                onChangeStudentInfo({ ...studentInfo, grade: e.target.value });
              }}
              className="min-h-[48px] w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-[#1C1F24] focus:border-[#273668] focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-zinc-700">반</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="예: 3"
              maxLength={2}
              value={studentInfo.classNum}
              onChange={(e) => {
                setErrorMsg('');
                onChangeStudentInfo({ ...studentInfo, classNum: e.target.value });
              }}
              className="min-h-[48px] w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-[#1C1F24] focus:border-[#273668] focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-zinc-700">번호</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="예: 15"
              maxLength={2}
              value={studentInfo.studentNum}
              onChange={(e) => {
                setErrorMsg('');
                onChangeStudentInfo({ ...studentInfo, studentNum: e.target.value });
              }}
              className="min-h-[48px] w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-[#1C1F24] focus:border-[#273668] focus:outline-none"
            />
          </label>
        </div>

        {/* Name */}
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-zinc-700">이름</span>
          <input
            type="text"
            placeholder="이름을 입력하세요"
            maxLength={20}
            value={studentInfo.name}
            onChange={(e) => {
              setErrorMsg('');
              onChangeStudentInfo({ ...studentInfo, name: e.target.value });
            }}
            className="min-h-[48px] w-full rounded-md border border-zinc-300 bg-white px-3.5 text-base text-[#1C1F24] focus:border-[#273668] focus:outline-none"
          />
        </label>

        {/* Pinned Pledge Statement Note */}
        <div className="relative mt-2 rounded-md border border-zinc-300 bg-[#FAF8F3] p-4">
          <span
            aria-hidden="true"
            className="washi-tape-mint pointer-events-none absolute -top-2.5 left-5 h-4 w-16 -rotate-1 rounded-[1px]"
          />
          <p className="font-mono-meta text-[11px] text-zinc-500">다짐 문구</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#1C1F24] whitespace-pre-line text-pretty-ko">
            {school.pledgeStatement}
          </p>
        </div>
      </div>

      {/* Right Page: Handwritten Signature Pad */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono-meta text-[11px] text-zinc-500">HANDWRITTEN SIGNATURE</p>
            <h3 className="font-serif-display text-xl font-bold text-[#1C1F24] mt-0.5 flex items-center gap-2">
              <PenLine className="h-4 w-4 text-[#273668]" />
              <span>손글씨 서명</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClearSignature}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-medium text-zinc-700 cursor-pointer"
          >
            <Eraser className="h-3.5 w-3.5" />
            <span>다시 쓰기</span>
          </button>
        </div>

        {/* Canvas Pad */}
        <div className="relative rounded-lg border-2 border-dashed border-zinc-400 bg-white overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-52 sm:h-56 touch-none cursor-crosshair block"
          />
          {!hasSignature && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-zinc-400 select-none">
              <span className="text-sm font-medium">이곳에 손가락이나 마우스로 서명해 주세요</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-6 right-6 border-b border-zinc-200"
          />
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs sm:text-sm font-medium text-[#B43B28]">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className="mt-2 w-full min-h-[50px] px-6 py-3 rounded-md bg-[#273668] hover:bg-[#1C284F] text-[#F4F1EA] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.98] cursor-pointer"
        >
          <span>다짐서 완성하기</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
};
