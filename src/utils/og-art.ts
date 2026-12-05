export const escapeXml = (value: string) =>
  value.replace(
    /[<>&'"]/g,
    (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[character] || character,
  );

const isWide = (character: string) =>
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303f\uff00-\uffef]/u.test(character);
const KEEP_WITH_PREVIOUS = '，。、：；！？）」』】》〉·—….,:;!?)]';

type Token = { text: string; width: number; space?: boolean };

const charWidth = (ch: string) => {
  if (isWide(ch)) return 1;
  if (ch === ' ') return 0.3;
  if (/[A-ZMW]/.test(ch)) return 0.64;
  if (/[ilI1.,:;!|']/.test(ch)) return 0.32;
  return 0.54;
};

const tokenize = (value: string): Token[] => {
  const tokens: Token[] = [];
  let word = '';
  let wordWidth = 0;

  const flushWord = () => {
    if (!word) return;
    tokens.push({ text: word, width: wordWidth });
    word = '';
    wordWidth = 0;
  };

  for (const ch of value.replace(/\s+/g, ' ').trim()) {
    if (isWide(ch)) {
      flushWord();
      tokens.push({ text: ch, width: 1 });
    } else if (ch === ' ') {
      flushWord();
      tokens.push({ text: ' ', width: 0.3, space: true });
    } else {
      word += ch;
      wordWidth += charWidth(ch);
    }
  }
  flushWord();
  return tokens;
};

export const wrapText = (value: string, maxUnits: number): string[] => {
  const lines: string[] = [];
  let line = '';
  let width = 0;

  for (const token of tokenize(value)) {
    if (token.space && !line) continue;
    const sticky = KEEP_WITH_PREVIOUS.includes(token.text);
    if (line && !token.space && width + token.width > maxUnits && !sticky) {
      lines.push(line.trimEnd());
      line = token.text;
      width = token.width;
    } else {
      line += token.text;
      width += token.width;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  return lines;
};

export const truncateLines = (lines: string[], maxLines: number): string[] => {
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[，。、：；！？,. ]+$/, '')}…`;
  return kept;
};

const createRng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/**
 * Deterministic Claude-style spiral galaxy motif bounded cleanly inside cx=958, r<=205
 * (i.e. x in [753, 1163]) so left-column typography up to x=690 never collides.
 */
export const renderOgGalaxy = (seed = 20261205) => {
  const rng = createRng(seed);
  const cx = 958;
  const cy = 310;
  const circles: string[] = [];

  for (let arm = 0; arm < 2; arm++) {
    const baseAngle = arm * Math.PI;
    for (let i = 0; i < 60; i++) {
      const t = i / 59;
      const radius = 18 + Math.pow(t, 0.88) * 165;
      const angle = baseAngle + t * 3.5;
      const spread = (rng() - 0.5) * (10 + t * 28);
      const px = Math.cos(angle) * radius - Math.sin(angle) * spread;
      const py = (Math.sin(angle) * radius + Math.cos(angle) * spread) * 0.64;
      const rot = -0.44;
      const x = cx + px * Math.cos(rot) - py * Math.sin(rot);
      const y = cy + px * Math.sin(rot) + py * Math.cos(rot);
      if (Math.hypot(x - cx, y - cy) > 192) continue;
      const r = (0.9 + (1 - t * 0.55) * rng() * 2.1).toFixed(2);
      const opacity = (0.24 + (1 - t * 0.5) * 0.65).toFixed(2);
      const fill = (t < 0.55 && i % 3 === 0) || i % 7 === 0 ? '#ee7c5f' : '#ebe8e2';
      circles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" opacity="${opacity}"/>`);
    }
  }

  return `
    <defs>
      <radialGradient id="og-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ee7c5f" stop-opacity="0.22"/>
        <stop offset="55%" stop-color="#ee7c5f" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#ee7c5f" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="210" fill="url(#og-glow)"/>
    <circle cx="${cx}" cy="${cy}" r="196" fill="none" stroke="#ebe8e2" stroke-opacity="0.14" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="180" fill="none" stroke="#ebe8e2" stroke-opacity="0.1" stroke-width="1" stroke-dasharray="3 6"/>
    <g transform="translate(${cx} ${cy}) rotate(-25)">
      <ellipse cx="0" cy="0" rx="160" ry="58" fill="none" stroke="#ebe8e2" stroke-opacity="0.16" stroke-width="1.2"/>
      <ellipse cx="0" cy="0" rx="112" ry="42" fill="none" stroke="#ee7c5f" stroke-opacity="0.48" stroke-width="1.4" stroke-dasharray="5 6"/>
    </g>
    ${circles.join('')}
    <path d="M${cx} ${cy - 22} C${cx + 2} ${cy - 5} ${cx + 5} ${cy - 2} ${cx + 22} ${cy} C${cx + 5} ${cy + 2} ${cx + 2} ${cy + 5} ${cx} ${cy + 22} C${cx - 2} ${cy + 5} ${cx - 5} ${cy + 2} ${cx - 22} ${cy} C${cx - 5} ${cy - 2} ${cx - 2} ${cy - 5} ${cx} ${cy - 22} Z" fill="#ee7c5f"/>
    <circle cx="${cx}" cy="${cy}" r="3.2" fill="#0a0b0f"/>
  `;
};

export const OG_SERIF_STACK =
  "'Songti SC', 'Noto Serif CJK SC', 'Source Han Serif SC', 'PingFang SC', 'Noto Sans CJK SC', Georgia, serif";
export const OG_SANS_STACK = "'PingFang SC', 'Noto Sans CJK SC', 'Source Han Sans SC', -apple-system, sans-serif";
export const OG_MONO_STACK = "ui-monospace, 'SF Mono', 'DejaVu Sans Mono', Menlo, monospace";
