export type AppRoute = 'home' | 'works' | 'github' | 'connect';

export type ParticleMode = 'orbital' | 'matrix' | 'pulse';

export type ThemeMode = 'dark' | 'light';

export type WorkCategory = '全部' | 'MBTI 系列' | '独立应用';

export type PlatformKind =
  | 'github'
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

export interface GitHubProject {
  /** Repository name on github.com/john-gmail */
  repo: string;
  title: string;
  description: string;
  language: string;
  updatedAt: string;
  repoUrl: string;
  /** Online preview (GitHub Pages) when one is live. */
  previewUrl?: string;
  /** Real runtime screenshot for the project card. */
  previewImage?: string;
  /** Note shown instead of a preview button when there is no live preview. */
  previewNote?: string;
  highlights: string[];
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

export interface PersistedBlogData {
  platforms: SocialPlatform[];
  particleMode: ParticleMode;
  theme: ThemeMode;
}
