/* Auto-fetch AI news into posts.json (run by the daily GitHub Action).
   Dependency-free: Node 18+ global fetch + regex RSS parsing.
   Sanitizes all text (strips tags/decodes entities) before writing. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FEEDS = [
  // Claude / Anthropic (wider window — this topic is less frequent)
  'https://news.google.com/rss/search?q=(%22Claude%20AI%22%20OR%20Anthropic%20OR%20%22Claude%20Opus%22%20OR%20%22Claude%20Code%22%20OR%20%22Claude%20Sonnet%22)%20when%3A14d&hl=en-US&gl=US&ceid=US:en',
  // LLM ecosystem
  'https://news.google.com/rss/search?q=(%22large%20language%20model%22%20OR%20LLM%20OR%20%22generative%20AI%22%20OR%20ChatGPT%20OR%20%22GPT-5%22%20OR%20Gemini%20OR%20Llama%20OR%20Mistral%20OR%20%22AI%20model%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en'
];
const MAX_POSTS = 40;
const OUT = 'posts.json';

function decode(s) {
  if (!s) return '';
  let t = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  // decode entities FIRST so any encoded tags become real tags, then strip tags
  t = t
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => { try { return String.fromCodePoint(+n); } catch { return ''; } })
    .replace(/&amp;/gi, '&');
  t = t.replace(/<[^>]+>/g, ' ');
  return t.replace(/\s+/g, ' ').trim();
}
function tag(block, name) {
  const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + name + '>', 'i'));
  return m ? m[1] : '';
}

async function fetchFeed(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'claude-expert-blog-bot/1.0 (+static site RSS aggregator)' } });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + url);
  const xml = await res.text();
  const items = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  return items.map((it) => {
    let title = decode(tag(it, 'title'));
    const link = decode(tag(it, 'link'));
    let source = decode(tag(it, 'source'));
    // Google News appends " - Source" to titles; lift it to source and strip from title
    const dash = title.lastIndexOf(' - ');
    if (dash > 20) {
      if (!source) source = title.slice(dash + 3);
      if (source && title.endsWith(' - ' + source)) title = title.slice(0, dash);
    }
    // Google News description is a related-links blob, not a real summary — skip it
    const summary = '';
    const d = new Date(tag(it, 'pubDate'));
    const date = isNaN(d) ? new Date().toISOString() : d.toISOString();
    return { title, link, source, summary, date };
  }).filter((p) => p.title && /^https?:\/\//i.test(p.link));
}

async function main() {
  let existingPosts = [];
  if (existsSync(OUT)) {
    try {
      const raw = JSON.parse(readFileSync(OUT, 'utf8'));
      if (Array.isArray(raw)) existingPosts = raw;
      else if (raw && Array.isArray(raw.posts)) existingPosts = raw.posts;
    } catch { existingPosts = []; }
  }

  const incoming = [];
  for (const f of FEEDS) {
    try { incoming.push(...await fetchFeed(f)); }
    catch (e) { console.error('feed failed:', e.message); }
  }

  const byLink = new Map();
  for (const p of existingPosts) if (p && p.link) byLink.set(p.link, p);
  let added = 0;
  for (const p of incoming) {
    if (!byLink.has(p.link)) { byLink.set(p.link, p); added++; }
  }

  const merged = [...byLink.values()]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_POSTS);

  // only rewrite when the post set actually changed (keeps updatedAt meaningful,
  // avoids a noisy commit on every scheduled run)
  if (JSON.stringify(merged) === JSON.stringify(existingPosts)) {
    console.log('No content changes. (' + merged.length + ' posts)');
    return;
  }
  const out = { updatedAt: new Date().toISOString(), posts: merged };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log('Wrote ' + merged.length + ' posts (' + added + ' new).');
}

main().catch((e) => { console.error(e); process.exit(1); });
