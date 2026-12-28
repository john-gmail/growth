import { ArrowUpRight } from 'lucide-react';
import { AppRoute, SocialPlatform } from '../types/blog';
import { SocialBrandIcon } from './SocialBrandIcon';

interface FooterProps {
  platforms: SocialPlatform[];
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ platforms, onNavigate }: FooterProps) {
  const quickPlatforms = platforms.slice(0, 6);

  return (
    <footer className="relative z-10 mt-24 border-t border-slate-200/80 bg-[#F8FAFC]/95 transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#050507]/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-base font-semibold tracking-tight text-slate-900 dark:text-white hover:opacity-80"
          >
            JOHN JIAO
          </button>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            独立开发者 · 作品集与 GitHub 项目 · © 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {quickPlatforms.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target={platform.url.startsWith('http') ? '_blank' : undefined}
              rel={platform.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`访问 ${platform.name} (${platform.handle})`}
              className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white whitespace-nowrap"
            >
              <SocialBrandIcon kind={platform.kind} className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#2563EB] dark:text-slate-400 dark:group-hover:text-[#38BDF8]" />
              <span>{platform.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
