import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Code,
  Columns2,
  Download,
  Eye,
  FileCode2,
  Heading2,
  Italic,
  Link2,
  List,
  PenLine,
  Quote,
  Save,
  Send,
  Upload,
} from 'lucide-react';
import { Article, ArticleCategory } from '../types/blog';
import { buildMarkdownExportFile, calculateReadingStats } from '../utils/markdown';
import { ArticleDraftInput, formatTodayDate, validateArticleInput } from '../utils/storage';
import { MarkdownRenderer } from './MarkdownRenderer';

interface MarkdownStudioProps {
  editingArticle: Article | null;
  onSaveArticle: (input: ArticleDraftInput) => void;
  onCancel: () => void;
}

type EditorPaneMode = 'split' | 'write' | 'preview';

const CATEGORIES: Array<Exclude<ArticleCategory, '全部'>> = [
  '交互美学',
  '独立思考',
  '工程笔记',
  '系统架构',
];

const DEFAULT_TEMPLATE = `# 在这里开始新的思考

写下你的观察、架构推导或项目复盘。右侧会实时渲染最终排版效果。

## 核心观点

- 支持 **粗体**、*斜体*、\`行内代码\` 与超链接
- 支持多语言代码块与一键复制

\`\`\`ts
export const principle = '让复杂系统呈现出安静而精准的秩序';
\`\`\`

> 好的写作工具应当隐身，只留下思绪与字句。`;

export function MarkdownStudio({
  editingArticle,
  onSaveArticle,
  onCancel,
}: MarkdownStudioProps) {
  const [title, setTitle] = useState(editingArticle?.title ?? '');
  const [summary, setSummary] = useState(editingArticle?.summary ?? '');
  const [category, setCategory] = useState<Exclude<ArticleCategory, '全部'>>(
    editingArticle?.category ?? '独立思考',
  );
  const [content, setContent] = useState(editingArticle?.content ?? '');
  const [paneMode, setPaneMode] = useState<EditorPaneMode>('split');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setTitle(editingArticle?.title ?? '');
    setSummary(editingArticle?.summary ?? '');
    setCategory(editingArticle?.category ?? '独立思考');
    setContent(editingArticle?.content ?? '');
    setErrorMsg(null);
  }, [editingArticle]);

  const stats = calculateReadingStats(content);

  const insertSyntax = (prefix: string, suffix = '', placeholder = '') => {
    const el = textareaRef.current;
    if (!el) {
      setContent((prev) => `${prev}${prefix}${placeholder}${suffix}`);
      return;
    }

    const start = el.selectionStart ?? content.length;
    const end = el.selectionEnd ?? content.length;
    const selected = content.slice(start, end) || placeholder;
    const next = `${content.slice(0, start)}${prefix}${selected}${suffix}${content.slice(end)}`;
    setContent(next);
    setErrorMsg(null);

    window.requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + prefix.length + selected.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const handleSubmit = (status: 'published' | 'draft') => {
    const draft: ArticleDraftInput = {
      id: editingArticle?.id,
      title,
      summary,
      category,
      content,
      status,
    };

    const validationError = validateArticleInput(draft);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    onSaveArticle(draft);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setContent(text);
      if (!title.trim()) {
        const headingMatch = /^#\s+(.+)$/m.exec(text);
        setTitle(headingMatch ? headingMatch[1].trim() : file.name.replace(/\.(md|markdown|txt)$/i, ''));
      }
      setErrorMsg(null);
    } catch {
      setErrorMsg('读取本地 Markdown 文件失败，请检查文件格式。');
    }
    e.target.value = '';
  };

  const handleExportCurrent = () => {
    const exportTitle = title.trim() || '未命名草稿';
    const fileContent = buildMarkdownExportFile(
      exportTitle,
      category,
      editingArticle?.publishedAt || formatTodayDate(),
      content,
    );
    const blob = new Blob([fileContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportTitle.slice(0, 40)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
      {/* Studio Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#38BDF8]">
            {editingArticle ? '编辑既有文章' : 'Markdown 写作台'}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {editingArticle ? '修订你的思考录' : '撰写新文章'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,.txt"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>导入 .md</span>
          </button>

          <button
            type="button"
            onClick={handleExportCurrent}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>导出 .md</span>
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
          >
            取消
          </button>

          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.09] whitespace-nowrap"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>存为草稿</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubmit('published')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>发布文章</span>
          </button>
        </div>
      </div>

      {/* Validation Error Alert */}
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/50 px-4 py-3 text-sm text-rose-200"
        >
          {errorMsg}
        </div>
      )}

      {/* Article Metadata Fields */}
      <div className="grid gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0D12]/90 p-5 md:grid-cols-12">
        <div className="space-y-1.5 md:col-span-6">
          <label htmlFor="article-title" className="block text-xs font-medium text-slate-400">
            文章标题
          </label>
          <input
            id="article-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="输入清晰有力的标题..."
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#050507] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
          />
        </div>

        <div className="space-y-1.5 md:col-span-3">
          <label htmlFor="article-category" className="block text-xs font-medium text-slate-400">
            所属分类
          </label>
          <select
            id="article-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Exclude<ArticleCategory, '全部'>)}
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#050507] px-3 text-sm text-white focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 md:col-span-3">
          <label htmlFor="article-summary" className="block text-xs font-medium text-slate-400">
            导语摘要（选填）
          </label>
          <input
            id="article-summary"
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="留空则自动截取正文..."
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#050507] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
          />
        </div>
      </div>

      {/* Editor Toolbar & Pane Mode Switcher */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0D13]/94">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
          {/* Formatting buttons */}
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => insertSyntax('\n## ', '', '二级标题')}
              aria-label="插入二级标题"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Heading2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('**', '**', '加粗文字')}
              aria-label="插入粗体"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Bold className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('*', '*', '斜体文字')}
              aria-label="插入斜体"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Italic className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('`', '`', 'code')}
              aria-label="插入行内代码"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Code className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('\n```ts\n', '\n```\n', '// 在此输入代码')}
              aria-label="插入代码块"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <FileCode2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('\n> ', '', '引用内容')}
              aria-label="插入引用"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Quote className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('\n- ', '', '列表项')}
              aria-label="插入无序列表"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => insertSyntax('[', '](https://)', '链接文本')}
              aria-label="插入超链接"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Link2 className="h-4 w-4" />
            </button>

            {!content.trim() && (
              <button
                type="button"
                onClick={() => setContent(DEFAULT_TEMPLATE)}
                className="ml-2 rounded-md border border-white/[0.1] px-2.5 py-1 text-xs text-slate-300 hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap"
              >
                载入示例模板
              </button>
            )}
          </div>

          {/* Right metrics + pane switcher */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono tabular-nums">
              <span>{stats.wordCount} 字</span>
              <span aria-hidden="true">·</span>
              <span>{stats.minutes} 分钟</span>
            </div>

            <div
              role="group"
              aria-label="切换编辑视图"
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#050507] p-1"
            >
              <button
                type="button"
                onClick={() => setPaneMode('write')}
                aria-pressed={paneMode === 'write'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                  paneMode === 'write' ? 'bg-[#1D2433] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>写作</span>
              </button>
              <button
                type="button"
                onClick={() => setPaneMode('split')}
                aria-pressed={paneMode === 'split'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                  paneMode === 'split' ? 'bg-[#1D2433] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>分栏</span>
              </button>
              <button
                type="button"
                onClick={() => setPaneMode('preview')}
                aria-pressed={paneMode === 'preview'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                  paneMode === 'preview' ? 'bg-[#1D2433] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>预览</span>
              </button>
            </div>
          </div>
        </div>

        {/* Editor & Preview Panes */}
        <div
          className={`grid min-h-[520px] ${
            paneMode === 'split' ? 'lg:grid-cols-2 lg:divide-x lg:divide-white/[0.08]' : 'grid-cols-1'
          }`}
        >
          {paneMode !== 'preview' && (
            <div className="flex flex-col">
              <label htmlFor="markdown-editor-textarea" className="sr-only">
                Markdown 正文编辑器
              </label>
              <textarea
                id="markdown-editor-textarea"
                ref={textareaRef}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="使用 Markdown 语法开始写作，例如 # 标题、**加粗**、```ts 代码块..."
                className="min-h-[520px] w-full flex-1 resize-none bg-transparent p-6 font-mono text-[14px] leading-relaxed text-slate-200 placeholder:text-slate-600 focus:outline-none"
              />
            </div>
          )}

          {paneMode !== 'write' && (
            <div
              data-testid="markdown-live-preview"
              className="min-h-[520px] overflow-y-auto bg-[#07080C]/65 p-6 sm:p-8"
            >
              {title.trim() && (
                <div className="mb-6 border-b border-white/[0.07] pb-4">
                  <p className="text-xs text-[#38BDF8]">{category}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
                </div>
              )}
              <MarkdownRenderer content={content} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
