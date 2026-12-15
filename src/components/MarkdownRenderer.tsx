import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { InlineToken, MarkdownBlock } from '../types/blog';
import { parseMarkdown } from '../utils/markdown';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(tokens: InlineToken[]) {
  return tokens.map((token, idx) => {
    switch (token.type) {
      case 'bold':
        return (
          <strong key={idx} className="font-semibold text-white">
            {token.value}
          </strong>
        );
      case 'italic':
        return (
          <em key={idx} className="italic text-slate-200">
            {token.value}
          </em>
        );
      case 'strike':
        return (
          <del key={idx} className="text-slate-500 line-through">
            {token.value}
          </del>
        );
      case 'code':
        return (
          <code
            key={idx}
            className="rounded-md border border-white/[0.08] bg-[#141824] px-1.5 py-0.5 text-[0.875em] text-[#7DD3FC]"
          >
            {token.value}
          </code>
        );
      case 'link':
        return (
          <a
            key={idx}
            href={token.href}
            target={token.href.startsWith('http') ? '_blank' : undefined}
            rel={token.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-[#38BDF8] underline decoration-[#38BDF8]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            {token.label}
          </a>
        );
      default:
        return <span key={idx}>{token.value}</span>;
    }
  });
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090B10]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 text-xs text-slate-400">
        <span className="font-mono">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="复制代码"
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13.5px] leading-relaxed text-slate-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const blocks: MarkdownBlock[] = parseMarkdown(content);

  if (blocks.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        开始在左侧输入 Markdown 内容，这里将实时呈现排版效果。
      </p>
    );
  }

  return (
    <div className="space-y-5 text-[15.5px] leading-[1.8] text-slate-300">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            if (block.level === 1) {
              return (
                <h1
                  key={block.id}
                  id={block.id}
                  className="pt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {renderInline(block.tokens)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  className="pt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {renderInline(block.tokens)}
                </h2>
              );
            }
            return (
              <h3
                key={block.id}
                id={block.id}
                className="pt-3 text-lg font-semibold tracking-tight text-slate-100"
              >
                {renderInline(block.tokens)}
              </h3>
            );

          case 'paragraph':
            return (
              <p key={index} className="text-slate-300">
                {renderInline(block.tokens)}
              </p>
            );

          case 'blockquote':
            return (
              <blockquote
                key={index}
                className="my-6 rounded-xl border border-white/[0.08] bg-[#0E1118]/90 px-6 py-4 text-[15px] leading-relaxed text-slate-200"
              >
                {renderInline(block.tokens)}
              </blockquote>
            );

          case 'ul':
            return (
              <ul key={index} className="space-y-2.5 pl-5 list-disc marker:text-[#38BDF8]">
                {block.items.map((item, idx) => (
                  <li key={idx} className="pl-1 text-slate-300">
                    {renderInline(item)}
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={index} className="space-y-2.5 pl-5 list-decimal marker:text-[#38BDF8] marker:font-mono">
                {block.items.map((item, idx) => (
                  <li key={idx} className="pl-1 text-slate-300">
                    {renderInline(item)}
                  </li>
                ))}
              </ol>
            );

          case 'code':
            return <CodeBlock key={index} language={block.language} code={block.code} />;

          case 'hr':
            return <hr key={index} className="my-8 border-white/[0.08]" />;

          default:
            return null;
        }
      })}
    </div>
  );
}
