import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, PenLine } from 'lucide-react';
import { Article } from '../types/blog';
import {
  buildMarkdownExportFile,
  calculateReadingStats,
  extractHeadings,
} from '../utils/markdown';
import { MarkdownRenderer } from './MarkdownRenderer';

interface ArticleReaderViewProps {
  article: Article;
  relatedArticles: Article[];
  onBack: () => void;
  onEdit: (articleId: string) => void;
  onReadArticle: (articleId: string) => void;
}

export function ArticleReaderView({
  article,
  relatedArticles,
  onBack,
  onEdit,
  onReadArticle,
}: ArticleReaderViewProps) {
  const [progress, setProgress] = useState(0);
  const headings = extractHeadings(article.content);
  const stats = calculateReadingStats(article.content);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [article.id]);

  const handleDownloadMd = () => {
    const fileContent = buildMarkdownExportFile(
      article.title,
      article.category,
      article.publishedAt,
      article.content,
    );
    const blob = new Blob([fileContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${article.title.slice(0, 40)}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative">
      {/* GPU Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-16 z-30 h-[2px] w-full origin-left bg-[#38BDF8]"
        style={{ transform: `scaleX(${progress})` }}
      />

      <article className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>返回思考录</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadMd}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>导出 .md</span>
            </button>
            <button
              type="button"
              onClick={() => onEdit(article.id)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>编辑文章</span>
            </button>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Prose Column */}
          <div className="lg:col-span-8">
            <header className="space-y-4 border-b border-white/[0.08] pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-[#38BDF8]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{stats.wordCount} 字</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">约 {stats.minutes} 分钟阅读</span>
              </div>

              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                {article.title}
              </h1>

              <p className="text-base leading-relaxed text-slate-400">{article.summary}</p>
            </header>

            <div className="pt-8">
              <MarkdownRenderer content={article.content} />
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-16 border-t border-white/[0.08] pt-10 space-y-5">
                <h2 className="text-base font-semibold text-white">继续阅读</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {relatedArticles.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onReadArticle(item.id)}
                      className="group flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0D12]/80 p-5 text-left transition-colors hover:border-[#38BDF8]/40"
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs text-slate-400">
                          {item.category} · <span className="font-mono tabular-nums">{item.publishedAt}</span>
                        </p>
                        <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#38BDF8]">
                          {item.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-white">
                        <span>阅读</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Table of Contents */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 space-y-5 rounded-2xl border border-white/[0.08] bg-[#0B0D13]/92 p-6">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400">
                文章目录
              </h2>
              {headings.length === 0 ? (
                <p className="text-xs text-slate-500">本文未包含分节标题。</p>
              ) : (
                <nav aria-label="文章章节目录" className="space-y-2.5">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`block text-sm leading-snug text-slate-400 transition-colors hover:text-[#38BDF8] ${
                        h.level === 2 ? 'pl-3' : h.level === 3 ? 'pl-6 text-xs' : 'font-medium text-slate-200'
                      }`}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
