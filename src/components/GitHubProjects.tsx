import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { AppRoute } from '../types/blog';
import { GITHUB_PROFILE_URL, GITHUB_PROJECTS } from '../data/githubProjects';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';
import { SocialBrandIcon } from './SocialBrandIcon';

function ProjectCard({ project }: { project: (typeof GITHUB_PROJECTS)[number] }) {
  const previewHref = project.previewUrl || project.repoUrl;

  return (
    <SpotlightCard>
      <div className="flex h-full flex-col">
        {project.previewImage && (
          <a
            href={previewHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`打开项目在线预览：${project.title}`}
            className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-transparent dark:bg-[#050507] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
          >
            <SafeImage
              src={project.previewImage}
              alt={`${project.title} 实际运行截图`}
              title={project.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-[#0D0F14] via-transparent to-transparent opacity-80 dark:block" />
          </a>
        )}
        <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-[#0284C7] dark:text-[#38BDF8]">
              <SocialBrandIcon kind="github" className="h-3.5 w-3.5" />
              john-gmail/{project.repo}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.language}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">更新于 {project.updatedAt}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-white/[0.06]">
          {project.previewUrl ? (
            <a
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>在线预览</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-slate-500">{project.previewNote}</span>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.12] dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white whitespace-nowrap"
          >
            <SocialBrandIcon kind="github" className="h-4 w-4" />
            <span>查看仓库</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

/** Home-page module: GitHub projects with previews. */
export function GitHubProjectsSection({
  onNavigate,
}: {
  onNavigate: (route: AppRoute) => void;
}) {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">02. GitHub 项目</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            github.com/john-gmail 公开项目
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            小游戏馆、星云捏捏、弹幕射击、互动玩法与独立站点源码都在这里，全部支持点击「在线预览」直接试玩。
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('github')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
        >
          <span>查看全部 GitHub 项目</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {GITHUB_PROJECTS.map((project) => (
          <ProjectCard key={project.repo} project={project} />
        ))}
      </div>
    </section>
  );
}

/** Dedicated GitHub page. */
export function GitHubView() {
  return (
    <section className="mx-auto max-w-6xl space-y-10 px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">GitHub · @john-gmail</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            公开项目与在线预览
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            这里汇总 github.com/john-gmail 上的全部公开仓库：抖音小站游戏馆、星云捏捏、霓虹星际战机、快手 Yoola 互动玩法、抖音小站与本站源码。全部提供在线预览，点开就能体验。
          </p>
        </div>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
        >
          <SocialBrandIcon kind="github" className="h-4 w-4" />
          <span>打开 GitHub 主页</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {GITHUB_PROJECTS.map((project) => (
          <ProjectCard key={project.repo} project={project} />
        ))}
      </div>
    </section>
  );
}
