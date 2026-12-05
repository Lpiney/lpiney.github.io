import { writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#0a0b0f"/>
  <circle cx="90" cy="90" r="64" fill="none" stroke="#ebe8e2" stroke-opacity="0.14" stroke-width="1.5"/>
  <ellipse cx="90" cy="90" rx="58" ry="22" transform="rotate(-28 90 90)" fill="none" stroke="#ee7c5f" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 6"/>
  <path d="M90 40 C94 74 106 86 140 90 C106 94 94 106 90 140 C86 106 74 94 40 90 C74 86 86 74 90 40 Z" fill="#ee7c5f"/>
  <circle cx="90" cy="90" r="6" fill="#0a0b0f"/>
</svg>`;

const renderer = new Resvg(svg, { fitTo: { mode: 'width', value: 180 } });
await writeFile(new URL('../public/apple-touch-icon.png', import.meta.url), renderer.render().asPng());

console.log('Generated public/apple-touch-icon.png');
