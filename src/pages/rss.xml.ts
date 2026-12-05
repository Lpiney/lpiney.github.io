import { getCollection } from 'astro:content';

const escapeXml = (value: string) =>
  value.replace(
    /[<>&'\"]/g,
    (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[character] || character,
  );

export async function GET({ site }: { site: URL | undefined }) {
  const siteUrl = site ?? new URL('http://localhost:4321');
  const basePath = import.meta.env.BASE_URL;
  const channelUrl = new URL(basePath, siteUrl).href;
  const selfUrl = new URL(`${basePath}rss.xml`, siteUrl).href;
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const stories = await getCollection('stories', ({ data }) => !data.draft);
  const entries = [
    ...posts.map((post) => ({
      title: post.data.title,
      link: new URL(`${basePath}posts/${post.id}/`, siteUrl).href,
      date: post.data.date,
      description: post.data.subtitle || post.data.title,
    })),
    ...stories.map((story) => ({
      title: `${story.data.title} · ${story.data.titleEn}`,
      link: new URL(`${basePath}fiction/${story.id}/`, siteUrl).href,
      date: story.data.date,
      description: story.data.subtitle || story.data.subtitleEn || story.data.titleEn,
    })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());
  const lastBuildDate = entries[0] ? entries[0].date.toUTCString() : new Date(0).toUTCString();
  const items = entries
    .map(
      (entry) =>
        `<item><title>${escapeXml(entry.title)}</title><link>${entry.link}</link><guid>${entry.link}</guid><pubDate>${entry.date.toUTCString()}</pubDate><description>${escapeXml(entry.description)}</description></item>`,
    )
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Bruce Log</title><link>${channelUrl}</link><description>Robotics, independent games, and curious technology.</description><atom:link href="${selfUrl}" rel="self" type="application/rss+xml"/><lastBuildDate>${lastBuildDate}</lastBuildDate><language>zh-CN</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
