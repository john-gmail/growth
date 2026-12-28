import { useEffect } from 'react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WorkItem } from '../types/blog';
import { SafeImage } from './SafeImage';

interface WorkDetailModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkDetailModal({ work, onClose }: WorkDetailModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 sm:p-8 dark:bg-black/88"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0B0D12]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭作品详情"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#050507]/75 text-white backdrop-blur-md transition-colors hover:bg-[#050507]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-transparent dark:bg-[#050507]">
              <SafeImage
                src={work.image}
                alt={work.title}
                title={work.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 hidden bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/25 to-transparent dark:block" />
            </div>

            <div className="space-y-8 p-6 sm:p-10">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{work.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{work.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{work.role}</span>
                </div>
                <h2
                  id="work-modal-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  {work.title}
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{work.subtitle}</p>
              </div>

              <div className="grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-5 dark:border-white/[0.08]">
                <div className="space-y-4 md:col-span-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">项目概述</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{work.summary}</p>
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">核心突破</h4>
                    <ul className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 list-disc pl-5 marker:text-[#2563EB] dark:marker:text-[#38BDF8]">
                      {work.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6 md:col-span-2">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">技术架构</h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {work.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 pt-2">
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
                    >
                      <span>访问项目演示</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    {work.repoUrl && (
                      <a
                        href={work.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.12] dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white whitespace-nowrap"
                      >
                        <Code2 className="h-4 w-4" />
                        <span>查看源码仓库</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
