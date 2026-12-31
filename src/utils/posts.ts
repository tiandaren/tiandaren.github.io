import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getPostSlug(post: PostEntry): string {
  return post.id.replace(/\.md$/, '');
}

export function formatDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${year}.${month}.${day}`;
}

export function formatMonthDay(date: Date): string {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${month}.${day}`;
}

export function getYear(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
  }).format(date);
}

export function getWordCount(body: string = ''): number {
  const plain = stripMarkdown(body);
  const cjkChars = (plain.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (plain.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  return cjkChars + latinWords;
}

export function formatWordCount(body: string = ''): string {
  const count = getWordCount(body);
  return `${new Intl.NumberFormat('zh-CN').format(count)} 字`;
}

export function stripMarkdown(markdown: string = ''): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getExcerpt(post: PostEntry, maxLen = 130): string {
  if (post.data.description) return post.data.description;
  const plain = stripMarkdown(post.body ?? '');
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}…`;
}

export interface CategoryNode {
  name: string;
  path: string;
  posts: PostEntry[];
  children: CategoryNode[];
}

export function getCategoryTree(posts: PostEntry[]): CategoryNode[] {
  const roots = new Map<string, CategoryNode>();

  for (const post of posts) {
    const cats = post.data.categories;
    if (!cats.length) continue;

    const top = cats[0];
    if (!roots.has(top)) {
      roots.set(top, { name: top, path: top, posts: [], children: [] });
    }
    const rootNode = roots.get(top)!;
    rootNode.posts.push(post);

    if (cats.length > 1) {
      const sub = cats[1];
      const subPath = `${top}/${sub}`;
      let child = rootNode.children.find((c) => c.name === sub);
      if (!child) {
        child = { name: sub, path: subPath, posts: [], children: [] };
        rootNode.children.push(child);
      }
      child.posts.push(post);
    }
  }

  return Array.from(roots.values()).sort((a, b) => b.posts.length - a.posts.length);
}

export function getAllCategoryPaths(posts: PostEntry[]): { path: string; label: string; posts: PostEntry[] }[] {
  const map = new Map<string, { path: string; label: string; posts: PostEntry[] }>();
  for (const post of posts) {
    const cats = post.data.categories;
    if (!cats.length) continue;
    for (let i = 0; i < cats.length; i++) {
      const path = cats.slice(0, i + 1).join('/');
      const label = cats.slice(0, i + 1).join(' / ');
      if (!map.has(path)) {
        map.set(path, { path, label, posts: [] });
      }
      map.get(path)!.posts.push(post);
    }
  }
  return Array.from(map.values());
}

export function getTagCounts(posts: PostEntry[]): { tag: string; count: number; posts: PostEntry[] }[] {
  const map = new Map<string, PostEntry[]>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      if (!map.has(tag)) map.set(tag, []);
      map.get(tag)!.push(post);
    }
  }
  return Array.from(map.entries())
    .map(([tag, list]) => ({ tag, count: list.length, posts: list }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
}

export interface SiteStats {
  postCount: number;
  totalWords: number;
  formattedWords: string;
}

export async function getSiteStats(): Promise<SiteStats> {
  const posts = await getPublishedPosts();
  const totalWords = posts.reduce((sum, post) => sum + getWordCount(post.body), 0);
  return {
    postCount: posts.length,
    totalWords,
    formattedWords: new Intl.NumberFormat('zh-CN').format(totalWords),
  };
}

export function formatApproxWords(words: number): string {
  if (words >= 10000) {
    return `${(words / 10000).toFixed(2)} 万字`;
  }
  return `${new Intl.NumberFormat('zh-CN').format(words)} 字`;
}

export function formatBuildTime(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}/${get('month')}/${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

export interface MonthlyStat {
  key: string;
  year: number;
  month: number;
  label: string;
  posts: number;
  words: number;
}

export function getLast12MonthsStats(
  posts: PostEntry[],
  now: Date = new Date()
): { months: MonthlyStat[]; totalPosts: number; totalWords: number } {
  const shanghaiParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'numeric',
  }).formatToParts(now);
  const curYear = Number(shanghaiParts.find((p) => p.type === 'year')?.value ?? now.getFullYear());
  const curMonth = Number(shanghaiParts.find((p) => p.type === 'month')?.value ?? now.getMonth() + 1);

  const months: MonthlyStat[] = [];
  const byKey = new Map<string, MonthlyStat>();

  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.UTC(curYear, curMonth - 1 - i, 1));
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const key = `${y}-${String(m).padStart(2, '0')}`;
    const entry: MonthlyStat = {
      key,
      year: y,
      month: m,
      label: `${m}月`,
      posts: 0,
      words: 0,
    };
    months.push(entry);
    byKey.set(key, entry);
  }

  for (const post of posts) {
    const pParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: 'numeric',
    }).formatToParts(post.data.date);
    const py = Number(pParts.find((p) => p.type === 'year')?.value);
    const pm = Number(pParts.find((p) => p.type === 'month')?.value);
    const key = `${py}-${String(pm).padStart(2, '0')}`;
    const bucket = byKey.get(key);
    if (bucket) {
      bucket.posts += 1;
      bucket.words += getWordCount(post.body);
    }
  }

  const totalPosts = months.reduce((s, m) => s + m.posts, 0);
  const totalWords = months.reduce((s, m) => s + m.words, 0);
  return { months, totalPosts, totalWords };
}

