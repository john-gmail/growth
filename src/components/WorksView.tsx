import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WorkCategory, WorkItem } from '../types/blog';
import { filterWorks } from '../utils/storage';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';

interface WorksViewProps {
  works: WorkItem[];
  onSelectWork: (work: WorkItem) => void;
}

const WORK_CATEGORIES: WorkCategory[] = ['全部', 'MBTI 系列', '独立应用'];

export function WorksView({ works, onSelectWork }: WorksViewProps) {
  const [category, setCategory] = useState<WorkCategory>('全部');
  const visibleWorks = filterWorks(works, category);

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">作品档案</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            线上产品展厅
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            收录已上线运行的 MBTI 系列应用与 LX 独立站点。点击卡片可查看详细介绍，或直接访问线上地址；GitHub 公开项目与在线预览在「GitHub 项目」模块。
          </p>
        </div>

        {/* Interactive Filter Segmented Bar */}
        <div
          role="group"
          aria-label="按作品类别筛选"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white/90 p-1 shadow-xs dark:border-white/[0.08] dark:bg-[#0B0D12]/90 dark:shadow-none"
        >
          {WORK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                category === cat
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visibleWorks.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-6 py-16 text-center dark:border-white/[0.08] dark:bg-[#0B0D12]/80">
          <p className="text-sm text-slate-600 dark:text-slate-400">当前分类下暂无展示作品。</p>
        </div>
      ) : (
        <div
          className={
            visibleWorks.length === 3
              ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
              : 'grid gap-6 md:grid-cols-2'
          }
        >
          {visibleWorks.map((work) => (
            <SpotlightCard key={work.id}>
              <div className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  aria-label={`打开作品详情：${work.title}`}
                  className="group flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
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

                  <div className="flex flex-1 flex-col space-y-2 p-6 pb-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="text-[#0284C7] dark:text-[#38BDF8]">{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{work.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.role}</span>
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#38BDF8]">
                      {work.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{work.summary}</p>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 px-6 py-4 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
                  <span className="font-mono truncate">{work.liveUrl.replace(/^https?:\/\//, '')}</span>
                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectWork(work)}
                      className="text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
                    >
                      详情
                    </button>
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#2563EB] transition-colors hover:text-slate-900 dark:text-[#38BDF8] dark:hover:text-white whitespace-nowrap"
                    >
                      <span>直达访问</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </section>
  );
}
