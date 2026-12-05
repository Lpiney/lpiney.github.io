const stripMarkup = (body: string) =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');

const extractLangBlock = (body: string, cls: 'lang-zh' | 'lang-en') => {
  const regex = new RegExp(`<div\\s+class=["']${cls}["'][^>]*>([\\s\\S]*?)<\\/div>`, 'gi');
  const matches = [...body.matchAll(regex)];
  return matches.length ? matches.map((m) => m[1]).join('\n') : null;
};

export const countHan = (text: string) => (text.match(/\p{Script=Han}/gu) ?? []).length;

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
