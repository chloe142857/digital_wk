import {
  CoreValueConfig,
  SchoolInfo,
  formatKoreanDate,
  getValuePledgeItems,
} from '../data/pledgeContent';
import { StudentInfo } from '../components/SignatureFormView';

export interface PledgeCertificateExportParams {
  school: SchoolInfo;
  values: CoreValueConfig[];
  checkedPledgeIds: Record<string, boolean>;
  studentInfo: StudentInfo;
  signatureDataUrl: string;
  date?: Date;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapKoreanText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  const paragraphs = text.split('\n');

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }

    const words = para.trim().split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else if (current) {
        lines.push(current);
        if (ctx.measureText(word).width <= maxWidth) {
          current = word;
        } else {
          // Single token wider than maxWidth: wrap cleanly within token
          let chunk = '';
          for (const ch of word) {
            const test = chunk + ch;
            if (ctx.measureText(test).width > maxWidth && chunk.length > 0) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk = test;
            }
          }
          current = chunk;
        }
      } else {
        let chunk = '';
        for (const ch of word) {
          const test = chunk + ch;
          if (ctx.measureText(test).width > maxWidth && chunk.length > 0) {
            lines.push(chunk);
            chunk = ch;
          } else {
            chunk = test;
          }
        }
        current = chunk;
      }
    }

    if (current) {
      lines.push(current);
    }
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

export async function exportCertificatePng(
  params: PledgeCertificateExportParams
): Promise<void> {
  const { school, values, checkedPledgeIds, studentInfo, signatureDataUrl } = params;
  const dateStr = formatKoreanDate(params.date ?? new Date());

  // Wait for web fonts to settle before rendering to canvas
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const signatureImg = await loadImage(signatureDataUrl);
  const crestImg = school.crestImageUrl ? await loadImage(school.crestImageUrl) : null;
  const badgeImgs = await Promise.all(
    values.map((v) => (v.badgeImageUrl ? loadImage(v.badgeImageUrl) : Promise.resolve(null)))
  );

  // Measure layout dimensions at 1x logical scale (1200px wide), then render at 2x DPI (2400px wide)
  const W = 1200;
  const OUTER_PAD = 34;
  const PAPER_X = OUTER_PAD + 14;
  const PAPER_W = W - (OUTER_PAD + 14) * 2;
  const INNER_X = PAPER_X + 52;
  const INNER_W = PAPER_W - 104;

  // Temporary canvas for text measurement
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d')!;

  mCtx.font = '500 17px "Pretendard Variable", "Pretendard", sans-serif';
  const statementLines = wrapKoreanText(mCtx, school.pledgeStatement, INNER_W - 72);
  const statementBoxH = 64 + statementLines.length * 28 + 24;

  // Measure 2-column grid for 5 value pledge cards (3 on left or 2-col layout: 3 rows of pairs)
  const COL_GAP = 24;
  const COL_W = (INNER_W - COL_GAP) / 2;
  mCtx.font = '500 15px "Pretendard Variable", "Pretendard", sans-serif';

  const cardHeights = values.map((val) => {
    const items = getValuePledgeItems(val).filter((i) => checkedPledgeIds[i.id]);
    let h = 68; // header height
    for (const item of items) {
      const lines = wrapKoreanText(mCtx, item.text, COL_W - 68);
      h += Math.max(24, lines.length * 22) + 14;
    }
    return Math.max(150, h + 16);
  });

  // 2-column row heights: [0,1], [2,3], [4 spans or left + signature on right? Let's put 5 value cards cleanly, and signature + footer below!]
  const row1H = Math.max(cardHeights[0], cardHeights[1]);
  const row2H = Math.max(cardHeights[2], cardHeights[3]);
  const row3H = cardHeights[4];

  // Calculate total logical height dynamically
  const HEADER_H = 152;
  const BADGES_H = 158;
  const FOOTER_SIGN_H = 190;
  const GAP = 26;

  const totalPaperH =
    46 +
    HEADER_H +
    GAP +
    BADGES_H +
    GAP +
    statementBoxH +
    GAP +
    row1H +
    20 +
    row2H +
    20 +
    row3H +
    GAP +
    FOOTER_SIGN_H +
    44;

  const H = totalPaperH + (OUTER_PAD + 14) * 2;

  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // 1. Cutting mat desk rim background
  ctx.fillStyle = '#4F7757';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 60) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy < H; gy += 60) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // 2. Deep Navy Passport outer binding frame
  ctx.save();
  ctx.shadowColor = 'rgba(10, 20, 16, 0.45)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#273668';
  drawRoundedRect(ctx, OUTER_PAD, OUTER_PAD, W - OUTER_PAD * 2, H - OUTER_PAD * 2, 20);
  ctx.fill();
  ctx.restore();

  // 3. Cream Archival Paper surface
  ctx.fillStyle = '#F4F1EA';
  drawRoundedRect(
    ctx,
    PAPER_X,
    OUTER_PAD + 14,
    PAPER_W,
    H - (OUTER_PAD + 14) * 2,
    12
  );
  ctx.fill();

  // Subtle paper dot texture
  ctx.fillStyle = 'rgba(28, 31, 36, 0.035)';
  for (let px = PAPER_X + 16; px < PAPER_X + PAPER_W - 16; px += 22) {
    for (let py = OUTER_PAD + 30; py < H - OUTER_PAD - 28; py += 22) {
      ctx.fillRect(px, py, 1.5, 1.5);
    }
  }

  let curY = OUTER_PAD + 14 + 46;

  // 4. Header: School Crest (left) + Title (center/left) + Student Badge Tag (right)
  const crestCx = INNER_X + 44;
  const crestCy = curY + 48;
  if (crestImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(crestCx, crestCy, 42, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(crestImg, crestCx - 40, crestCy - 40, 80, 80);
    ctx.restore();
  } else {
    ctx.fillStyle = '#E4E4E7';
    ctx.beginPath();
    ctx.arc(crestCx, crestCy, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#A1A1AA';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#52525B';
    ctx.font = '600 12px "Pretendard Variable", "Pretendard", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const crestWords = wrapKoreanText(ctx, school.crestName, 64);
    crestWords.forEach((line, idx) => {
      const offsetY = (idx - (crestWords.length - 1) / 2) * 15;
      ctx.fillText(line, crestCx, crestCy + offsetY);
    });
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#5A606C';
  ctx.font = '500 13px "IBM Plex Mono", monospace';
  ctx.fillText(`${school.schoolName} · ${school.pledgeTitle}`, INNER_X + 106, curY + 26);

  ctx.fillStyle = '#1C1F24';
  ctx.font = '700 32px "Noto Serif KR", Georgia, serif';
  ctx.fillText(school.certificateTitle, INNER_X + 106, curY + 68);

  ctx.fillStyle = '#52525B';
  ctx.font = '500 15px "Pretendard Variable", "Pretendard", sans-serif';
  ctx.fillText(
    `${studentInfo.grade}학년 ${studentInfo.classNum}반 ${studentInfo.studentNum}번  ${studentInfo.name}`,
    INNER_X + 106,
    curY + 100
  );

  // Right date stamp
  ctx.textAlign = 'right';
  ctx.fillStyle = '#273668';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(dateStr, INNER_X + INNER_W, curY + 26);

  // Dashed divider below header
  curY += HEADER_H - 16;
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = '#C8C3B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(INNER_X, curY);
  ctx.lineTo(INNER_X + INNER_W, curY);
  ctx.stroke();
  ctx.restore();

  curY += 16 + GAP;

  // 5. Collected 5 Badges Row
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5A606C';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText('COLLECTED BADGES (5/5)', INNER_X, curY + 12);

  const badgeAreaY = curY + 24;
  const badgeGap = 18;
  const badgeW = (INNER_W - badgeGap * 4) / 5;
  const badgeH = 122;

  values.forEach((val, idx) => {
    const bx = INNER_X + idx * (badgeW + badgeGap);
    const bImg = badgeImgs[idx];

    if (bImg) {
      const circleSize = 98;
      const cx = bx + badgeW / 2;
      const imgX = cx - circleSize / 2;
      const imgY = badgeAreaY + 2;

      ctx.save();
      ctx.shadowColor = 'rgba(28, 31, 36, 0.14)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 2;
      ctx.drawImage(bImg, imgX, imgY, circleSize, circleSize);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = val.accentColor;
      ctx.font = '600 13px "Pretendard Variable", "Pretendard", sans-serif';
      ctx.fillText(val.name, cx, badgeAreaY + badgeH - 4);
    } else {
      ctx.fillStyle = val.accentSoftBg;
      ctx.strokeStyle = val.accentColor;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, bx, badgeAreaY, badgeW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.strokeStyle = val.accentBorder;
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, bx + 10, badgeAreaY + 24, badgeW - 20, 68, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = val.accentColor;
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`0${val.order}`, bx + 10, badgeAreaY + 17);

      ctx.textAlign = 'right';
      ctx.fillText('획득', bx + badgeW - 10, badgeAreaY + 17);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = val.accentColor;
      ctx.font = '700 14px "Pretendard Variable", "Pretendard", sans-serif';
      ctx.fillText(val.badgeName, bx + badgeW / 2, badgeAreaY + 58);
      ctx.textBaseline = 'alphabetic';

      ctx.textAlign = 'center';
      ctx.fillStyle = '#52525B';
      ctx.font = '500 11px "Pretendard Variable", "Pretendard", sans-serif';
      ctx.fillText(val.name, bx + badgeW / 2, badgeAreaY + badgeH - 11);
    }
  });

  curY += BADGES_H + GAP;

  // 6. Pledge Statement Box with Washi Tape Accent
  ctx.fillStyle = '#FAF8F3';
  ctx.strokeStyle = '#D4CFC3';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, INNER_X, curY, INNER_W, statementBoxH, 8);
  ctx.fill();
  ctx.stroke();

  // Washi tape strip
  ctx.save();
  ctx.translate(INNER_X + 74, curY);
  ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(235, 207, 132, 0.78)';
  ctx.fillRect(-44, -9, 88, 18);
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#5A606C';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText('다짐 문구', INNER_X + 32, curY + 34);

  ctx.fillStyle = '#1C1F24';
  ctx.font = '500 17px "Pretendard Variable", "Pretendard", sans-serif';
  statementLines.forEach((line, i) => {
    ctx.fillText(line, INNER_X + 32, curY + 64 + i * 28);
  });

  curY += statementBoxH + GAP;

  // 7. Checked Pledges by 5 Core Values
  const drawValueCard = (
    val: CoreValueConfig,
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    ctx.fillStyle = '#FAF8F3';
    ctx.strokeStyle = val.accentBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();

    // Header bar
    ctx.fillStyle = val.accentColor;
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`0${val.order} · ${val.code}`, x + 20, y + 26);

    ctx.fillStyle = '#1C1F24';
    ctx.font = '700 19px "Noto Serif KR", Georgia, serif';
    ctx.fillText(val.name, x + 20, y + 52);

    const items = getValuePledgeItems(val).filter((i) => checkedPledgeIds[i.id]);
    let itemY = y + 78;
    ctx.font = '500 15px "Pretendard Variable", "Pretendard", sans-serif';

    for (const item of items) {
      // Small check square
      ctx.fillStyle = val.accentColor;
      drawRoundedRect(ctx, x + 20, itemY - 12, 16, 16, 3);
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 23.5, itemY - 4);
      ctx.lineTo(x + 26.5, itemY - 1);
      ctx.lineTo(x + 32.5, itemY - 8);
      ctx.stroke();

      ctx.fillStyle = '#1C1F24';
      const lines = wrapKoreanText(ctx, item.text, w - 68);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, x + 46, itemY + li * 22);
      });
      itemY += Math.max(24, lines.length * 22) + 12;
    }
  };

  drawValueCard(values[0], INNER_X, curY, COL_W, row1H);
  drawValueCard(values[1], INNER_X + COL_W + COL_GAP, curY, COL_W, row1H);
  curY += row1H + 20;

  drawValueCard(values[2], INNER_X, curY, COL_W, row2H);
  drawValueCard(values[3], INNER_X + COL_W + COL_GAP, curY, COL_W, row2H);
  curY += row2H + 20;

  // 5th value spans full width cleanly or sits nicely with balanced width
  drawValueCard(values[4], INNER_X, curY, INNER_W, row3H);
  curY += row3H + GAP;

  // 8. Footer: Date, Student Info, Handwritten Signature
  ctx.fillStyle = '#FAF8F3';
  ctx.strokeStyle = '#C8C3B8';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, INNER_X, curY, INNER_W, FOOTER_SIGN_H, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#5A606C';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText('SIGNED DATE', INNER_X + 32, curY + 40);

  ctx.fillStyle = '#1C1F24';
  ctx.font = '600 18px "Pretendard Variable", "Pretendard", sans-serif';
  ctx.fillText(dateStr, INNER_X + 32, curY + 70);

  ctx.fillStyle = '#5A606C';
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.fillText('STUDENT', INNER_X + 32, curY + 114);

  ctx.fillStyle = '#1C1F24';
  ctx.font = '700 22px "Noto Serif KR", Georgia, serif';
  ctx.fillText(
    `${school.schoolName} ${studentInfo.grade}학년 ${studentInfo.classNum}반 ${studentInfo.studentNum}번 ${studentInfo.name}`,
    INNER_X + 32,
    curY + 148
  );

  // Signature area on right side of footer
  const sigBoxX = INNER_X + INNER_W - 330;
  const sigBoxY = curY + 26;
  const sigBoxW = 298;
  const sigBoxH = 136;

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#D4CFC3';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, sigBoxX, sigBoxY, sigBoxW, sigBoxH, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#71717A';
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillText('SIGNATURE', sigBoxX + 14, sigBoxY + 20);

  if (signatureImg) {
    ctx.drawImage(signatureImg, sigBoxX + 16, sigBoxY + 24, sigBoxW - 32, sigBoxH - 34);
  }

  // Trigger PNG download
  const safeName = studentInfo.name.trim().replace(/[^가-힣a-zA-Z0-9_-]/g, '') || '학생';
  const filename = `${school.schoolName}_AI에듀테크_활용약속_${safeName}.png`;

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );

  if (blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
