import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AppRoute, ParticleMode, SocialPlatform, WorkItem } from '../types/blog';
import { HERO_VISUAL_URL } from '../data/seed';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';
import { SocialBrandIcon } from './SocialBrandIcon';
import { GitHubProjectsSection } from './GitHubProjects';
import { GITHUB_PROJECTS } from '../data/githubProjects';

interface HomeViewProps {
  works: WorkItem[];
  platforms: SocialPlatform[];
  particleMode: ParticleMode;
  onChangeParticleMode: (mode: ParticleMode) => void;
  onSelectWork: (work: WorkItem) => void;
  onNavigate: (route: AppRoute) => void;
}

const PARTICLE_MODES: Array<{ id: ParticleMode; label: string }> = [
  { id: 'orbital', label: '星轨引力' },
  { id: 'matrix', label: '量子矩阵' },
  { id: 'pulse', label: '脉冲星流' },
];

export function HomeView({
  works,
  platforms,
  particleMode,
  onChangeParticleMode,
  onSelectWork,
  onNavigate,
}: HomeViewProps) {
  const homePlatforms = platforms.filter((p) => p.showOnHome);
  const visiblePlatforms = homePlatforms.length > 0 ? homePlatforms : platforms.slice(0, 4);

  return (
    <div className="space-y-24 pb-8">
      {/* Split-Screen Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between space-y-8 lg:col-span-6"
          >
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">
                创意技术工程师 · 空间界面与独立开发
              </p>

              <h1 className="max-w-xl text-[clamp(2.05rem,3.45vw,3.15rem)] font-semibold leading-[1.18] tracking-tight text-slate-900 dark:text-white">
                <span className="block">在代码与光影之间，</span>
                <span className="block">构筑可触摸的数字作品</span>
              </h1>

              <p className="max-w-lg text-[15.5px] leading-[1.75] text-slate-600 dark:text-slate-300">
                这里汇总我的独立 Web 产品与 GitHub 公开项目，互动玩法点开就能在线试玩。移动鼠标或点击画布，与深空粒子场实时交互。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2563EB] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>探索作品展厅</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('github')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-200 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.12] dark:bg-white/[0.02] dark:text-slate-200 dark:hover:border-white/25 dark:hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>查看 GitHub 项目</span>
              </button>
            </div>
          </motion.div>

          {/* Right Matching-Height Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="h-full min-h-[300px] sm:min-h-[360px]">
              <div className="relative h-full w-full overflow-hidden">
                <SafeImage
                  src={HERO_VISUAL_URL}
                  alt="MBTI 人格洞察测评（mbti.niulai.hk）实际运行画面"
                  title="MBTI 人格洞察 · mbti.niulai.hk"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-[#050507]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="text-xs text-slate-300">2026 线上代表作品</p>
                    <p className="mt-1 font-display text-base font-medium text-white">
                      MBTI 人格洞察 · mbti.niulai.hk
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectWork(works[0])}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] transition-colors hover:text-white whitespace-nowrap"
                  >
                    <span>查看细节</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Full-Width Metrics & Particle Field Control Strip */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200/90 bg-white/92 p-5 shadow-sm transition-colors duration-200 sm:grid-cols-2 lg:grid-cols-4 lg:items-center dark:border-white/[0.08] dark:bg-[#0B0D13]/92 dark:shadow-none">
          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {works.length}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">核心交互与视觉作品</p>
          </div>

          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {GITHUB_PROJECTS.length}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">GitHub 公开项目（含在线预览）</p>
          </div>

          <div className="space-y-1">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {platforms.length}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">跨平台关联个人主页</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>背景粒子场模式</span>
            </div>
            <div
              role="group"
              aria-label="切换粒子特效模式"
              className="inline-flex w-full items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/90 p-1 dark:border-white/[0.08] dark:bg-[#050507]"
            >
              {PARTICLE_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeParticleMode(m.id)}
                  aria-pressed={particleMode === m.id}
                  className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    particleMode === m.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1D2433] dark:text-white dark:shadow-none'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-200/80 bg-white/70 py-3.5 dark:border-white/[0.06] dark:bg-[#07080C]/70"
      >
        <div className="animate-editorial-marquee flex w-max items-center gap-10 text-xs font-medium tracking-wider text-slate-500">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-10">
              <span>空间交互架构</span>
              <span>·</span>
              <span>实时粒子物理学</span>
              <span>·</span>
              <span>黑白双主题界面</span>
              <span>·</span>
              <span>互动玩法在线试玩</span>
              <span>·</span>
              <span>开源工程实验</span>
              <span>·</span>
              <span>GitHub / 独立产品 / 邮件联络</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Works Bento Grid */}
      <section className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">01. 精选作品</p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              近期代表作与交互实验
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('works')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
          >
            <span>查看全部作品</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {works.slice(0, 3).map((work) => (
            <SpotlightCard key={work.id}>
              <button
                type="button"
                onClick={() => onSelectWork(work)}
                aria-label={`查看作品详情：${work.title}`}
                className="group flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-transparent dark:bg-[#050507]">
                  <SafeImage
                    src={work.image}
                    alt={work.title}
                    title={work.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 hidden bg-gradient-to-t from-[#0D0F14] via-transparent to-transparent opacity-80 dark:block" />
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{work.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#38BDF8]">
                      {work.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{work.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono truncate">{work.liveUrl.replace(/^https?:\/\//, '')}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                      <span>展开</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" />
                    </span>
                  </div>
                </div>
              </button>
            </SpotlightCard>
          ))}
        </div>

      </section>

      <GitHubProjectsSection onNavigate={onNavigate} />

      {/* Linked Personal Platforms Preview */}
      <section className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">03. 关联平台</p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              在更多数字节点找到我
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('connect')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
          >
            <span>管理全部关联平台</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`grid gap-5 sm:grid-cols-2 ${
            visiblePlatforms.length <= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          {visiblePlatforms.map((platform) => (
            <SpotlightCard key={platform.id} enableTilt>
              <a
                href={platform.url}
                target={platform.url.startsWith('http') ? '_blank' : undefined}
                rel={platform.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex h-full flex-col justify-between space-y-5 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-[#2563EB]/40 group-hover:text-[#2563EB] dark:border-white/[0.1] dark:bg-[#050507] dark:text-slate-200 dark:group-hover:border-[#38BDF8]/40 dark:group-hover:text-[#38BDF8]">
                    <SocialBrandIcon kind={platform.kind} className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-900 dark:text-slate-500 dark:group-hover:text-white" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{platform.name}</h3>
                  <p className="font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">{platform.handle}</p>
                  <p className="pt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {platform.description}
                  </p>
                </div>

                <p className="text-xs text-slate-500">{platform.activityNote}</p>
              </a>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
