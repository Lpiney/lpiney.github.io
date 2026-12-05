import { escapeXml, OG_MONO_STACK, OG_SANS_STACK, OG_SERIF_STACK, renderOgGalaxy } from '../../utils/og-art';

export function GET() {
  const title = escapeXml('Bruce Log');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#0a0b0f"/>
    <rect x="24" y="24" width="1152" height="582" rx="10" fill="none" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="72" y1="112" x2="696" y2="112" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="72" y1="518" x2="696" y2="518" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="736" y1="24" x2="736" y2="606" stroke="#ebe8e2" stroke-opacity="0.08" stroke-width="1"/>
    ${renderOgGalaxy(20261205)}
    <circle cx="78" cy="84" r="4" fill="#ee7c5f"/>
    <text x="94" y="90" fill="#ee7c5f" font-family="${OG_MONO_STACK}" font-size="16" letter-spacing="2.6">NIGHT GALLERY · FIELD NOTES</text>
    <text x="72" y="274" fill="#ebe8e2" font-family="${OG_SERIF_STACK}" font-size="78" font-weight="500">${title}</text>
    <text x="72" y="346" fill="#ebe8e2" font-family="${OG_SERIF_STACK}" font-size="30" opacity="0.92">离开世界之前，一切都是过程</text>
    <text x="72" y="402" fill="#a8a59e" font-family="${OG_SANS_STACK}" font-size="22">Robotics · indie games · curious technology</text>
    <text x="72" y="556" fill="#9a968e" font-family="${OG_MONO_STACK}" font-size="15" letter-spacing="2">BILINGUAL ARCHIVE · SINCE 2024</text>
  </svg>`;

  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
