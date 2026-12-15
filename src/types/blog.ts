export type AppRoute = 'home' | 'works' | 'journal' | 'article' | 'studio' | 'connect';

export type ParticleMode = 'orbital' | 'matrix' | 'pulse';

export type WorkCategory = '全部' | 'MBTI 系列' | '独立应用' | '开源项目';

export type ArticleCategory = '全部' | '系统架构' | '交互美学' | '工程笔记' | '独立思考';

export type PlatformKind =
  | 'x'
  | 'github'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'dribbble'
  | 'email'
  | 'website';

export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<WorkCategory, '全部'>;
  year: string;
  role: string;
  featured: boolean;
  span?: 'wide' | 'standard';
  image: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: Exclude<ArticleCategory, '全部'>;
  content: string;
  publishedAt: string;
  updatedAt: string;
  featured?: boolean;
  status: 'published' | 'draft';
}

export interface SocialPlatform {
  id: string;
  name: string;
  kind: PlatformKind;
  handle: string;
  url: string;
  description: string;
  activityNote: string;
  showOnHome: boolean;
}

export interface HeadingItem {
  id: string;
  text: string;
  level: 1 | 2 | 3;
}

export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'strike'; value: string }
  | { type: 'code'; value: string }
  | { type: 'link'; label: string; href: string };

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3; id: string; tokens: InlineToken[]; rawText: string }
  | { type: 'paragraph'; tokens: InlineToken[] }
  | { type: 'code'; language: string; code: string }
  | { type: 'blockquote'; tokens: InlineToken[] }
  | { type: 'ul'; items: InlineToken[][] }
  | { type: 'ol'; items: InlineToken[][] }
  | { type: 'hr' };

export interface PersistedBlogData {
  articles: Article[];
  platforms: SocialPlatform[];
  particleMode: ParticleMode;
}
