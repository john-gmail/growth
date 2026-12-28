import React, { useState } from 'react';
import { ArrowUpRight, Check, Eye, EyeOff, PenLine, Plus, Trash2, X } from 'lucide-react';
import { PlatformKind, SocialPlatform } from '../types/blog';
import { PlatformDraftInput, validatePlatformInput } from '../utils/storage';
import { SocialBrandIcon } from './SocialBrandIcon';
import { SpotlightCard } from './SpotlightCard';

interface ConnectViewProps {
  platforms: SocialPlatform[];
  onSavePlatform: (input: PlatformDraftInput) => void;
  onDeletePlatform: (id: string) => void;
}

const PLATFORM_KIND_OPTIONS: Array<{ value: PlatformKind; label: string }> = [
  { value: 'github', label: 'GitHub' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'dribbble', label: 'Dribbble' },
  { value: 'email', label: 'Email' },
  { value: 'website', label: '自定义网站' },
];

const EMPTY_FORM: PlatformDraftInput = {
  name: '',
  kind: 'website',
  handle: '',
  url: 'https://',
  description: '',
  activityNote: '',
  showOnHome: true,
};

export function ConnectView({
  platforms,
  onSavePlatform,
  onDeletePlatform,
}: ConnectViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<PlatformDraftInput>(EMPTY_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const openCreateForm = () => {
    setForm(EMPTY_FORM);
    setErrorMsg(null);
    setShowForm(true);
  };

  const openEditForm = (platform: SocialPlatform) => {
    setForm({
      id: platform.id,
      name: platform.name,
      kind: platform.kind,
      handle: platform.handle,
      url: platform.url,
      description: platform.description,
      activityNote: platform.activityNote,
      showOnHome: platform.showOnHome,
    });
    setErrorMsg(null);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validatePlatformInput(form);
    if (err) {
      setErrorMsg(err);
      return;
    }
    onSavePlatform(form);
    setShowForm(false);
    setForm(EMPTY_FORM);
    setErrorMsg(null);
  };

  const handleToggleHome = (platform: SocialPlatform) => {
    onSavePlatform({
      ...platform,
      showOnHome: !platform.showOnHome,
    });
  };

  const handleCopyHandle = async (platform: SocialPlatform) => {
    try {
      await navigator.clipboard.writeText(platform.url);
      setCopiedId(platform.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore if clipboard API blocked
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-12 px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">跨平台连接与社交矩阵</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            个人外部平台与联络入口
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            这里集中展示并管理我的所有外部主页，包括 GitHub 与 Email 等联络入口。你可以随时新增、修改链接，或控制哪些平台展示在首页精选区。
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap md:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>添加关联平台</span>
        </button>
      </div>

      {/* Add / Edit Platform Panel */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#3B82F6]/35 bg-white/96 p-6 shadow-sm dark:border-[#3B82F6]/40 dark:bg-[#0B0E16]/96 dark:shadow-none"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {form.id ? '编辑关联平台' : '新增关联平台'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="关闭平台编辑表单"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200"
            >
              {errorMsg}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <label htmlFor="platform-kind" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                平台图标类型
              </label>
              <select
                id="platform-kind"
                value={form.kind}
                onChange={(e) => setForm({ ...form, kind: e.target.value as PlatformKind })}
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white"
              >
                {PLATFORM_KIND_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="platform-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                平台名称
              </label>
              <input
                id="platform-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="例如：GitHub、Dribbble、Bilibili"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="platform-handle" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                账号标识
              </label>
              <input
                id="platform-handle"
                type="text"
                value={form.handle}
                onChange={(e) => setForm({ ...form, handle: e.target.value })}
                placeholder="例如：@jiaojinqian"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="platform-url" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                主页链接
              </label>
              <input
                id="platform-url"
                type="text"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder="https://..."
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="platform-desc" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                平台内容说明
              </label>
              <input
                id="platform-desc"
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="介绍你在这个平台分享什么内容..."
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="platform-activity" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                更新频率或备注
              </label>
              <input
                id="platform-activity"
                type="text"
                value={form.activityNote}
                onChange={(e) => setForm({ ...form, activityNote: e.target.value })}
                placeholder="例如：每周更新开源实验"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none dark:border-white/[0.1] dark:bg-[#050507] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={form.showOnHome}
                onChange={(e) => setForm({ ...form, showOnHome: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 bg-white accent-[#3B82F6] dark:border-white/20 dark:bg-[#050507]"
              />
              <span>在首页“关联平台”区域优先展示</span>
            </label>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-[40px] rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 dark:border-white/[0.12] dark:text-slate-300 dark:hover:text-white"
              >
                取消
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-[#3B82F6] px-5 py-2 text-xs font-medium text-white hover:bg-[#2563EB]"
              >
                {form.id ? '保存修改' : '确认添加'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Platforms Matrix Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <SpotlightCard key={platform.id} enableTilt={false}>
            <div className="flex h-full flex-col justify-between space-y-6 p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#0284C7] dark:border-white/[0.1] dark:bg-[#050507] dark:text-[#38BDF8]">
                      <SocialBrandIcon kind={platform.kind} className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-slate-900 dark:text-white">{platform.name}</h2>
                      <p className="font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">{platform.handle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleHome(platform)}
                      aria-label={
                        platform.showOnHome
                          ? `取消在首页展示 ${platform.name}`
                          : `在首页展示 ${platform.name}`
                      }
                      title={platform.showOnHome ? '已在首页展示' : '仅在连接页展示'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                        platform.showOnHome
                          ? 'border-[#0284C7]/35 text-[#0284C7] hover:bg-[#0284C7]/10 dark:border-[#38BDF8]/35 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/10'
                          : 'border-slate-200 text-slate-400 hover:text-slate-700 dark:border-white/[0.08] dark:text-slate-500 dark:hover:text-slate-200'
                      }`}
                    >
                      {platform.showOnHome ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(platform)}
                      aria-label={`编辑平台：${platform.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-white"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeletePlatform(platform.id)}
                      aria-label={`移除平台：${platform.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-white/[0.08] dark:text-slate-400 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{platform.description}</p>
                <p className="text-xs text-slate-500">{platform.activityNote}</p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => handleCopyHandle(platform)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white whitespace-nowrap"
                >
                  {copiedId === platform.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                      <span>已复制链接</span>
                    </>
                  ) : (
                    <span>复制主页链接</span>
                  )}
                </button>

                <a
                  href={platform.url}
                  target={platform.url.startsWith('http') ? '_blank' : undefined}
                  rel={platform.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-900 transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#38BDF8] whitespace-nowrap"
                >
                  <span>直达主页</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
