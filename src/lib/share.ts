import { CITIES, SOURCES, cityNumberLabel } from '../data';
import type { City } from '../data/types';

const DISPLAY = '"Bricolage Grotesque Variable", "Arial Black", sans-serif';
const SERIF = '"Instrument Serif", Georgia, serif';
const BODY = '"DM Sans Variable", Arial, sans-serif';
const MONO = '"DM Mono", "Courier New", monospace';

const CARD_W = 1080;
const CARD_H = 1350;

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
  weight: number | string,
  family: string,
): number {
  let size = maxSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !current) {
      current = test;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
    last = last.slice(0, -1);
  }
  kept[maxLines - 1] = `${last.replace(/[\s,.;:]+$/, '')}…`;
  return kept;
}

function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
) {
  let cursor = x;
  for (const char of text) {
    ctx.fillText(char, cursor, y);
    cursor += ctx.measureText(char).width + spacing;
  }
  return cursor - spacing;
}

function drawTrackedRight(
  ctx: CanvasRenderingContext2D,
  text: string,
  rightX: number,
  y: number,
  spacing: number,
) {
  ctx.font = ctx.font;
  const widths = [...text].map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (text.length - 1);
  let cursor = rightX - total;
  [...text].forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += widths[index] + spacing;
  });
}

function drawBrandMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  roundRect(ctx, x, y, size, size, size * 0.27);
  ctx.fillStyle = '#15132B';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + size * 0.5, y + size * 0.45, size * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#FFC53D';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + size * 0.14, y + size * 0.62);
  ctx.quadraticCurveTo(x + size * 0.32, y + size * 0.52, x + size * 0.5, y + size * 0.66);
  ctx.quadraticCurveTo(x + size * 0.68, y + size * 0.78, x + size * 0.86, y + size * 0.62);
  ctx.lineTo(x + size * 0.86, y + size * 0.8);
  ctx.quadraticCurveTo(x + size * 0.66, y + size * 0.92, x + size * 0.5, y + size * 0.8);
  ctx.quadraticCurveTo(x + size * 0.32, y + size * 0.68, x + size * 0.14, y + size * 0.8);
  ctx.closePath();
  ctx.fillStyle = '#FF5E4A';
  ctx.fill();
  ctx.restore();
}

async function ensureFonts() {
  if (!('fonts' in document)) return;
  const requests = [
    `800 120px ${DISPLAY}`,
    `700 48px ${DISPLAY}`,
    `600 42px ${DISPLAY}`,
    `500 34px ${BODY}`,
    `700 28px ${BODY}`,
    `400 24px ${BODY}`,
    `400 22px ${MONO}`,
    `400 190px ${SERIF}`,
    `italic 400 190px ${SERIF}`,
  ];
  await Promise.allSettled(requests.map((font) => document.fonts.load(font, 'Wrapped Rayagada 486 Pune 25%')));
  await document.fonts.ready;
}

export async function makeShareCard(city: City): Promise<string> {
  await ensureFonts();

  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available in this browser.');

  const p = city.palette;
  const pad = 72;
  const contentW = CARD_W - pad * 2;

  // Ground
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  if (p.bg2) {
    const ground = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    ground.addColorStop(0, p.bg);
    ground.addColorStop(1, p.bg2);
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
  }

  // Orbit rings — a quiet, palette-aware decoration in the top-right corner
  ctx.save();
  ctx.strokeStyle = withAlpha(p.ink, 0.11);
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(CARD_W + 40, 170, 170 + i * 64 + (city.pattern % 3) * 12, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = p.accent2;
  ctx.beginPath();
  ctx.arc(CARD_W - 150, 292, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Masthead
  drawBrandMark(ctx, pad, 58, 56);
  ctx.fillStyle = p.ink;
  ctx.textBaseline = 'alphabetic';
  ctx.font = `800 27px ${DISPLAY}`;
  ctx.letterSpacing = '0px';
  ctx.fillText('CITY WRAPPED', pad + 72, 84);
  ctx.globalAlpha = 0.72;
  ctx.font = `400 17px ${MONO}`;
  drawTracked(ctx, 'THE OYO EDITION · CHECKIN 2027', pad + 72, 108, 1.3);
  ctx.globalAlpha = 1;

  ctx.font = `400 19px ${MONO}`;
  drawTrackedRight(ctx, `NO. ${cityNumberLabel(city)} / ${CITIES.length}`, CARD_W - pad, 94, 1.6);

  ctx.strokeStyle = withAlpha(p.ink, 0.28);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 148);
  ctx.lineTo(CARD_W - pad, 148);
  ctx.stroke();

  // City tag
  ctx.fillStyle = p.ink;
  ctx.font = `500 19px ${MONO}`;
  drawTracked(ctx, city.tag.toUpperCase(), pad, 200, 2.2);

  // City name
  const nameSize = fitFont(ctx, city.name, contentW - 20, 126, 78, 800, DISPLAY);
  ctx.font = `800 ${nameSize}px ${DISPLAY}`;
  ctx.fillStyle = p.ink;
  ctx.fillText(city.name, pad - 3, 324);
  ctx.globalAlpha = 0.72;
  ctx.font = `400 20px ${MONO}`;
  drawTracked(ctx, `${city.region} · ${city.country}`.toUpperCase(), pad, 366, 1.8);
  ctx.globalAlpha = 1;

  // Headline
  ctx.fillStyle = p.ink;
  ctx.font = `500 18px ${MONO}`;
  drawTracked(ctx, 'THE HEADLINE', pad, 434, 2.4);

  const { value, label } = city.headline;
  const numeric = /^[\d£#]/.test(value);
  const valueSize = numeric
    ? fitFont(ctx, value, contentW + 14, 236, 92, 800, DISPLAY)
    : fitFont(ctx, value, contentW + 10, 190, 86, 400, SERIF);
  ctx.font = numeric ? `800 ${valueSize}px ${DISPLAY}` : `400 ${valueSize}px ${SERIF}`;
  ctx.fillText(value, pad - (numeric ? 4 : 0), 648);

  ctx.font = `600 43px ${DISPLAY}`;
  const labelLines = wrapLines(ctx, label, contentW - 20, 3);
  const labelTop = 700;
  labelLines.forEach((line, i) => {
    ctx.fillText(line, pad, labelTop + i * 51);
  });

  // Dek
  const ruleY = labelTop + labelLines.length * 51 + 22;
  ctx.fillStyle = p.accent;
  ctx.fillRect(pad, ruleY, 64, 6);
  ctx.fillStyle = p.ink;
  ctx.globalAlpha = 0.9;
  ctx.font = `500 32px ${BODY}`;
  const dekLines = wrapLines(ctx, city.dek, contentW - 30, 4);
  dekLines.forEach((line, i) => {
    ctx.fillText(line, pad, ruleY + 54 + i * 44);
  });
  ctx.globalAlpha = 1;

  // Receipt footer
  const footerTop = CARD_H - 186;
  ctx.strokeStyle = withAlpha(p.ink, 0.26);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, footerTop);
  ctx.lineTo(CARD_W - pad, footerTop);
  ctx.stroke();

  ctx.fillStyle = p.ink;
  ctx.globalAlpha = 0.7;
  ctx.font = `500 17px ${MONO}`;
  drawTracked(ctx, 'THE RECEIPT', pad, footerTop + 40, 2.2);
  ctx.globalAlpha = 1;

  const firstSource = SOURCES[city.sourceIds[0]];
  const sourceLine = firstSource
    ? `Ritesh Agarwal (@riteshagar) on X · ${firstSource.dateLabel}`
    : 'Ritesh Agarwal (@riteshagar) on X';
  ctx.font = `500 27px ${BODY}`;
  ctx.fillText(sourceLine, pad, footerTop + 82);

  ctx.globalAlpha = 0.66;
  ctx.font = `400 19px ${BODY}`;
  ctx.fillText(
    'Unofficial fan project. Not affiliated with OYO, PRISM or Ritesh Agarwal.',
    pad,
    footerTop + 122,
  );
  ctx.globalAlpha = 1;

  return canvas.toDataURL('image/png');
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function shareCardFile(
  dataUrl: string,
  filename: string,
  title: string,
  text: string,
): Promise<'shared' | 'cancelled' | 'unsupported'> {
  try {
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], filename, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title, text });
      return 'shared';
    }
    if (navigator.share) {
      await navigator.share({ title, text, url: window.location.href });
      return 'shared';
    }
    return 'unsupported';
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    return 'unsupported';
  }
}

export function cityUrl(city: City): string {
  const configured = import.meta.env.VITE_SITE_URL as string | undefined;
  const base = configured ? configured.replace(/\/$/, '') : window.location.origin;
  return `${base}/c/${city.slug}`;
}

export function buildPostText(city: City): string {
  return `${city.name} in @riteshagar’s #Checkin2027 thread: ${city.headline.value} ${city.headline.label}.\n\nAll from his 18 posts on Dec 31, 2026, wrapped city by city. Receipts 👇`;
}

export function xIntentUrl(text: string, url: string): string {
  const params = new URLSearchParams({ text, url });
  return `https://x.com/intent/post?${params.toString()}`;
}
