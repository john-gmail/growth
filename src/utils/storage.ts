import {
  Article,
  ArticleCategory,
  ParticleMode,
  PersistedBlogData,
  PlatformKind,
  SocialPlatform,
  WorkCategory,
  WorkItem,
} from '../types/blog';
import { SEED_ARTICLES, SEED_PLATFORMS } from '../data/seed';

export const STORAGE_KEY = 'johnjiao_blog_platform_v3';

export interface ArticleDraftInput {
  id?: string;
  title: string;
  summary: string;
  category: Exclude<ArticleCategory, '全部'>;
  content: string;
  status: 'published' | 'draft';
}

export interface PlatformDraftInput {
  id?: string;
  name: string;
  kind: PlatformKind;
  handle: string;
  url: string;
  description: string;
  activityNote: string;
  showOnHome: boolean;
}

export function validateArticleInput(input: ArticleDraftInput): string | null {
  if (!input.title.trim()) {
    return '请输入文章标题后再保存或发布。';
  }
  if (!input.content.trim()) {
    return '请输入 Markdown 正文内容。';
  }
  return null;
}

export function validatePlatformInput(input: PlatformDraftInput): string | null {
  if (!input.name.trim()) {
    return '请输入平台名称，例如 GitHub、Dribbble 或 Bilibili。';
  }
  if (!input.handle.trim()) {
    return '请输入账号名称或标识，例如 @username。';
  }
  const trimmedUrl = input.url.trim();
  if (!trimmedUrl) {
    return '请输入有效的个人主页链接。';
  }
  if (
    !trimmedUrl.startsWith('https://') &&
    !trimmedUrl.startsWith('http://') &&
    !trimmedUrl.startsWith('mailto:')
  ) {
    return '链接需以 https://、http:// 或 mailto: 开头。';
  }
  return null;
}

export function formatTodayDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function upsertArticle(
  articles: Article[],
  input: ArticleDraftInput,
  today: string = formatTodayDate(),
): { articles: Article[]; saved: Article } {
  const cleanTitle = input.title.trim();
  const cleanContent = input.content.trim();
  const derivedSummary =
    input.summary.trim() ||
    cleanContent
      .replace(/```[\s\S]*?```/g, '')
      .replace(/[#>*_`~\-\[\]()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 88);

  if (input.id) {
    const existing = articles.find((a) => a.id === input.id);
    if (existing) {
      const updated: Article = {
        ...existing,
        title: cleanTitle,
        summary: derivedSummary,
        category: input.category,
        content: cleanContent,
        status: input.status,
        updatedAt: today,
      };
      return {
        articles: articles.map((a) => (a.id === input.id ? updated : a)),
        saved: updated,
      };
    }
  }

  const created: Article = {
    id: `article-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: cleanTitle,
    summary: derivedSummary,
    category: input.category,
    content: cleanContent,
    publishedAt: today,
    updatedAt: today,
    featured: false,
    status: input.status,
  };

  return {
    articles: [created, ...articles],
    saved: created,
  };
}

export function deleteArticleById(articles: Article[], id: string): Article[] {
  return articles.filter((article) => article.id !== id);
}

export function upsertPlatform(
  platforms: SocialPlatform[],
  input: PlatformDraftInput,
): { platforms: SocialPlatform[]; saved: SocialPlatform } {
  const normalized: Omit<SocialPlatform, 'id'> = {
    name: input.name.trim(),
    kind: input.kind,
    handle: input.handle.trim(),
    url: input.url.trim(),
    description: input.description.trim() || '个人关联平台主页与最新动态入口。',
    activityNote: input.activityNote.trim() || '持续更新中',
    showOnHome: input.showOnHome,
  };

  if (input.id) {
    const existing = platforms.find((p) => p.id === input.id);
    if (existing) {
      const updated: SocialPlatform = { id: existing.id, ...normalized };
      return {
        platforms: platforms.map((p) => (p.id === existing.id ? updated : p)),
        saved: updated,
      };
    }
  }

  const created: SocialPlatform = {
    id: `platform-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...normalized,
  };

  return {
    platforms: [...platforms, created],
    saved: created,
  };
}

export function deletePlatformById(platforms: SocialPlatform[], id: string): SocialPlatform[] {
  return platforms.filter((p) => p.id !== id);
}

export function filterWorks(works: WorkItem[], category: WorkCategory): WorkItem[] {
  if (category === '全部') return works;
  return works.filter((w) => w.category === category);
}

export function filterArticles(
  articles: Article[],
  category: ArticleCategory,
  query: string,
  includeDrafts = true,
): Article[] {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    if (!includeDrafts && article.status !== 'published') return false;
    if (category !== '全部' && article.category !== category) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery) ||
      article.content.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function loadPersistedState(): PersistedBlogData {
  const fallback: PersistedBlogData = {
    articles: SEED_ARTICLES,
    platforms: SEED_PLATFORMS,
    particleMode: 'orbital',
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedBlogData>;
    return {
      articles:
        Array.isArray(parsed.articles) && parsed.articles.length > 0
          ? parsed.articles
          : SEED_ARTICLES,
      platforms:
        Array.isArray(parsed.platforms) && parsed.platforms.length > 0
          ? parsed.platforms
          : SEED_PLATFORMS,
      particleMode:
        parsed.particleMode === 'orbital' ||
        parsed.particleMode === 'matrix' ||
        parsed.particleMode === 'pulse'
          ? parsed.particleMode
          : 'orbital',
    };
  } catch {
    return fallback;
  }
}

export function savePersistedState(data: PersistedBlogData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
