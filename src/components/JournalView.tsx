import { useState } from 'react';
import { ArrowRight, PenLine, Search, Trash2 } from 'lucide-react';
import { Article, ArticleCategory } from '../types/blog';
import { calculateReadingStats } from '../utils/markdown';
import { filterArticles } from '../utils/storage';

interface JournalViewProps {
  articles: Article[];
  onReadArticle: (articleId: string) => void;
  onEditArticle: (articleId: string) => void;
  onDeleteArticle: (articleId: string) => void;
  onCreateNew: () => void;
}

const ARTICLE_CATEGORIES: ArticleCategory[] = [
  '全部',
  '交互美学',
  '独立思考',
  '工程笔记',
  '系统架构',
];

export function JournalView({
  articles,
  onReadArticle,
  onEditArticle,
  onDeleteArticle,
  onCreateNew,
}: JournalViewProps) {
  const [category, setCategory] = useState<ArticleCategory>('全部');
  const [query, setQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const visibleArticles = filterArticles(articles, category, query, true);

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#38BDF8]">思考录与技术归档</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            用 Markdown 记录长期主义思考
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-slate-400">
            涵盖界面物理交互、前端图形性能、独立写作系统与个人数字资产沉淀。共收录{' '}
            <span className="font-mono tabular-nums text-slate-200">{articles.length}</span> 篇文章。
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap md:self-auto"
        >
          <PenLine className="h-4 w-4" aria-hidden="true" />
          <span>新建 Markdown 文章</span>
        </button>
      </div>

      {/* Search & Category Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="按文章分类筛选"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B0D12]/90 p-1"
        >
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                category === cat
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="journal-search" className="sr-only">
            搜索文章标题或内容
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索标题、关键词或内容..."
            className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#0B0D12]/90 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
          />
        </div>
      </div>

      {/* Article List */}
      {visibleArticles.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12]/80 px-6 py-16 text-center space-y-4">
          <p className="text-base font-medium text-slate-200">未找到匹配的文章</p>
          <p className="text-sm text-slate-400">
            尝试切换分类、清空搜索词，或直接进入写作台撰写一篇新文章。
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('全部');
              setQuery('');
            }}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0B0D13]/92">
          {visibleArticles.map((article) => {
            const stats = calculateReadingStats(article.content);
            const isConfirming = pendingDeleteId === article.id;

            return (
              <article
                key={article.id}
                className="flex flex-col gap-4 px-6 py-6 transition-colors hover:bg-white/[0.025] lg:flex-row lg:items-center lg:justify-between"
              >
                <button
                  type="button"
                  onClick={() => onReadArticle(article.id)}
                  className="group flex-1 space-y-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="text-[#38BDF8]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{stats.wordCount} 字</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{stats.minutes} 分钟阅读</span>
                    {article.status === 'draft' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-400">草稿</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#38BDF8] sm:text-xl">
                    {article.title}
                  </h2>

                  <p className="max-w-3xl text-sm leading-relaxed text-slate-400">
                    {article.summary}
                  </p>
                </button>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onReadArticle(article.id)}
                    aria-label={`阅读文章：${article.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap"
                  >
                    <span>阅读</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEditArticle(article.id)}
                    aria-label={`编辑文章：${article.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>编辑</span>
                  </button>

                  {isConfirming ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteArticle(article.id);
                          setPendingDeleteId(null);
                        }}
                        aria-label={`确认删除文章：${article.title}`}
                        className="min-h-[40px] rounded-lg bg-rose-600 px-3 py-2 text-xs font-medium text-white hover:bg-rose-500 whitespace-nowrap"
                      >
                        确认删除
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(null)}
                        className="min-h-[40px] rounded-lg border border-white/[0.12] px-3 py-2 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(article.id)}
                      aria-label={`删除文章：${article.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
