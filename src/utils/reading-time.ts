const stripMarkup = (body: string) =>
  body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');

export const extractLangBlock = (body: string, cls: 'lang-zh' | 'lang-en') => {
  const regex = new RegExp(`<div\\s+class=["']${cls}["'][^>]*>([\\s\\S]*?)<\\/div>`, 'gi');
  const matches = [...body.matchAll(regex)];
  return matches.length ? matches.map((m) => m[1]).join('\n') : null;
};

const normalizeHeading = (text: string) =>
  text
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Partitions rendered H2 headings by which .lang-zh / .lang-en block they appear in,
 * instead of guessing language via a Han-character regex.
 */
export const partitionTocHeadings = <T extends { depth: number; text: string; slug: string }>(
  body: string,
  headings: T[],
) => {
  const h2s = headings.filter((h) => h.depth === 2);
  const zhBlock = extractLangBlock(body, 'lang-zh');
  const enBlock = extractLangBlock(body, 'lang-en');

  if (!zhBlock && !enBlock) {
    return { chineseToc: h2s, englishToc: h2s };
  }

  const extractH2Texts = (block: string | null) =>
    new Set(
      (block ?? '')
        .split('\n')
        .map((line) => /^##\s+(.+?)\s*#*$/.exec(line.trim())?.[1])
        .filter((value): value is string => Boolean(value))
        .map(normalizeHeading),
    );

  const zhSet = extractH2Texts(zhBlock);
  const enSet = extractH2Texts(enBlock);

  const chineseToc = h2s.filter((h) => zhSet.has(normalizeHeading(h.text)));
  const englishToc = h2s.filter((h) => enSet.has(normalizeHeading(h.text)));

  return { chineseToc, englishToc };
};

export const countHan = (text: string) => (text.match(/\p{Script=Han}/gu) ?? []).length;

export const countProseHan = (body: string) => {
  const zhBlock = extractLangBlock(body, 'lang-zh');
  return countHan(stripMarkup(zhBlock ?? body));
};

const countWords = (text: string) =>
  (text.replace(/\p{Script=Han}/gu, ' ').match(/[A-Za-z][A-Za-z'’-]*/g) ?? []).length;

export const readingTime = (body: string) => {
  const zhBlock = extractLangBlock(body, 'lang-zh');
  const enBlock = extractLangBlock(body, 'lang-en');

  const zhSource = stripMarkup(zhBlock ?? body);
  const enSource = stripMarkup(enBlock ?? body);

  const han = countHan(zhSource);
  const enWords = countWords(enSource);

  const rawZh = Math.max(1, Math.round(han / 400));
  const rawEn = Math.max(1, Math.round(enWords / 220));

  const zhEditionOnly = han > 600 && enWords < 120;
  const enEditionOnly = enWords > 240 && han < 120;

  return {
    zhMinutes: enEditionOnly ? rawEn : rawZh,
    enMinutes: zhEditionOnly ? rawZh : rawEn,
    zhEditionOnly,
    enEditionOnly,
  };
};
