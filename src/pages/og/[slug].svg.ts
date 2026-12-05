import { getCollection } from 'astro:content';
import {
  escapeXml,
  OG_MONO_STACK,
  OG_SANS_STACK,
  OG_SERIF_STACK,
  renderOgGalaxy,
  truncateLines,
  wrapText,
} from '../../utils/og-art';

export async function getStaticPaths() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const stories = await getCollection('stories', ({ data }) => !data.draft);
  return [
    ...posts.map((post) => ({
      params: { slug: post.id },
      props: {
        title: post.data.title,
        subtitle: post.data.subtitle || '',
        date: post.data.date.getUTCFullYear(),
        tag: post.data.tags[0] || 'FIELD NOTE',
      },
    })),
    ...stories.map((story) => ({
      params: { slug: `fiction-${story.id}` },
      props: {
        title: story.data.title,
        subtitle: story.data.subtitle || story.data.titleEn,
        date: story.data.date.getUTCFullYear(),
        tag: 'FICTION ARCHIVE',
      },
    })),
  ];
}

export function GET({ props }: { props: { title: string; subtitle: string; date: number; tag: string } }) {
  const titleLines = truncateLines(wrapText(props.title, 12.2), 3).map(escapeXml);
  const titleSize = titleLines.length === 1 ? 56 : titleLines.length === 2 ? 48 : 42;
  const titleLineHeight = Math.round(titleSize * 1.34);
  const titleStartY = titleLines.length === 3 ? 214 : titleLines.length === 2 ? 236 : 272;

  const titleMarkup = titleLines
    .map((line, index) => `<tspan x="72" dy="${index === 0 ? 0 : titleLineHeight}">${line}</tspan>`)
    .join('');

  const subtitleLines = truncateLines(wrapText(props.subtitle, 24), 3).map(escapeXml);
  const subtitleStartY = titleStartY + (titleLines.length - 1) * titleLineHeight + 66;
  const subtitleMarkup = subtitleLines
    .map((line, index) => `<tspan x="72" dy="${index === 0 ? 0 : 36}">${line}</tspan>`)
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#0a0b0f"/>
    <rect x="24" y="24" width="1152" height="582" rx="10" fill="none" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="72" y1="112" x2="696" y2="112" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="72" y1="518" x2="696" y2="518" stroke="#ebe8e2" stroke-opacity="0.11" stroke-width="1"/>
    <line x1="736" y1="24" x2="736" y2="606" stroke="#ebe8e2" stroke-opacity="0.08" stroke-width="1"/>
    ${renderOgGalaxy(20260711)}
    <circle cx="78" cy="84" r="4" fill="#ee7c5f"/>
    <text x="94" y="90" fill="#ee7c5f" font-family="${OG_MONO_STACK}" font-size="16" letter-spacing="2.6">BRUCE LOG · ${props.date}</text>
    <text x="72" y="${titleStartY}" fill="#ebe8e2" font-family="${OG_SERIF_STACK}" font-size="${titleSize}" font-weight="600">${titleMarkup}</text>
    ${
      subtitleLines.length
        ? `<text x="72" y="${subtitleStartY}" fill="#a8a59e" font-family="${OG_SANS_STACK}" font-size="22">${subtitleMarkup}</text>`
        : ''
    }
    <text x="72" y="556" fill="#9a968e" font-family="${OG_MONO_STACK}" font-size="15" letter-spacing="2">NIGHT GALLERY / ${escapeXml(props.tag.toUpperCase())}</text>
  </svg>`;

  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
