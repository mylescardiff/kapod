// Pulls the latest KaPod! videos from YouTube's public RSS feed and writes
// src/data/episodes.json. Runs before every build (npm run build), and the
// GitHub Action rebuilds daily, so new episodes appear on the site on their own.
// If YouTube can't be reached, the existing episodes.json is kept as-is.
import { writeFile, readFile } from 'node:fs/promises';

const CHANNEL_ID = 'UCM3vpE3OtWY4Hmx9GgE5yTw';
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUT = new URL('../src/data/episodes.json', import.meta.url);

const decode = (s = '') =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1].trim()) : '';
};

// Tag episodes with a segment when the title names it.
const SEGMENTS = [
  { id: 'fff', name: 'Force, Fantastic, or Fear', match: /force,?\s*fantastic|\bfff\b/i },
  { id: 'predalienator', name: 'Predalienator', match: /predalien/i },
];

async function main() {
  let xml;
  try {
    const res = await fetch(FEED, { headers: { 'User-Agent': 'kapod-site-build' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    xml = await res.text();
  } catch (err) {
    const existing = JSON.parse(await readFile(OUT, 'utf8').catch(() => '[]'));
    console.warn(`[episodes] Could not reach YouTube (${err.message}); keeping ${existing.length} saved episodes.`);
    return;
  }

  const episodes = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const title = pick(e, 'title');
    const segment = SEGMENTS.find((s) => s.match.test(title));
    return {
      id: pick(e, 'yt:videoId'),
      title,
      published: pick(e, 'published'),
      description: pick(e, 'media:description'),
      segment: segment ? { id: segment.id, name: segment.name } : null,
    };
  });

  if (!episodes.length) {
    console.warn('[episodes] Feed had no entries; keeping saved episodes.');
    return;
  }

  await writeFile(OUT, JSON.stringify(episodes, null, 2) + '\n');
  console.log(`[episodes] Saved ${episodes.length} episodes (latest: "${episodes[0].title}").`);
}

main();
