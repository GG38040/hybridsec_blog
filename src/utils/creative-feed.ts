import { curatedPosts, feedUrl, publicationUrl, type CreativePost } from '../data/creative';

// RSS is external and optional. Only plain text and approved publication links
// reach the page; never render remote HTML or execute remote scripts.
function field(xml: string, name: string): string {
  const raw = xml.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + name + '>', 'i'))?.[1] ?? '';
  return raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/g, (_, key: string) => ({
      amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'"
    }[key] ?? ' '))
    .replace(/\s+/g, ' ').trim();
}

export function parseCreativeFeed(xml: string): CreativePost[] {
  const posts: CreativePost[] = [];
  for (const match of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
    const item = match[1];
    const title = field(item, 'title').slice(0, 200);
    try {
      const url = new URL(field(item, 'link'));
      if (url.origin !== new URL(publicationUrl).origin || !url.pathname.startsWith('/p/') || !title) continue;
      url.search = '';
      url.hash = '';
      const rawDate = new Date(field(item, 'pubDate'));
      const description = field(item, 'description');
      posts.push({
        title, url: url.href,
        description: description.length > 240 ? description.slice(0, 237) + '…' : description,
        date: Number.isFinite(rawDate.valueOf()) ? rawDate.toISOString().slice(0, 10) : undefined
      });
      if (posts.length >= 12) break;
    } catch { /* skip malformed links */ }
  }
  return posts;
}

async function load(): Promise<CreativePost[]> {
  let feedPosts: CreativePost[] = [];
  try {
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(6000), redirect: 'error', headers: { Accept: 'application/rss+xml, application/xml, text/xml' } });
    if (!response.ok || !response.body) throw new Error('RSS unavailable');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let xml = '', size = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 2_000_000) throw new Error('RSS size limit');
        xml += decoder.decode(value, { stream: true });
      }
      xml += decoder.decode();
    } finally {
      await reader.cancel().catch(() => {});
    }
    feedPosts = parseCreativeFeed(xml);
  } catch {
    console.warn('Creative RSS unavailable; using curated content and publication links.');
  }
  return [...new Map([...feedPosts, ...curatedPosts].map(post => [post.url, post])).values()];
}
let pending: Promise<CreativePost[]> | undefined;
export function getCreativePosts() {
  return pending ??= load();
}
