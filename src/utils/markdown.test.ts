import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMarkdownExportFile,
  calculateReadingStats,
  extractHeadings,
  parseInlineTokens,
  parseMarkdown,
  sanitizeUrl,
} from './markdown';

test('sanitizeUrl allows safe protocols and rejects javascript payloads', () => {
  assert.equal(sanitizeUrl('https://github.com/jiaojinqian'), 'https://github.com/jiaojinqian');
  assert.equal(sanitizeUrl('mailto:jiaobq123@gmail.com'), 'mailto:jiaobq123@gmail.com');
  assert.equal(sanitizeUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '#');
});

test('parseInlineTokens parses bold, italic, code, strike, and links', () => {
  const tokens = parseInlineTokens('支持 **加粗**、*斜体*、`const x = 1` 与 [GitHub](https://github.com)');
  assert.equal(tokens.some((t) => t.type === 'bold' && t.value === '加粗'), true);
  assert.equal(tokens.some((t) => t.type === 'italic' && t.value === '斜体'), true);
  assert.equal(tokens.some((t) => t.type === 'code' && t.value === 'const x = 1'), true);
  assert.equal(
    tokens.some((t) => t.type === 'link' && t.label === 'GitHub' && t.href === 'https://github.com'),
    true,
  );
});

test('parseMarkdown parses headings, code blocks, lists, blockquotes, and rules', () => {
  const md = `# 主标题\n\n> 一句引用\n\n- 第一项\n- 第二项\n\n1. 步骤一\n2. 步骤二\n\n\`\`\`ts\nconst a = 1;\n\`\`\`\n\n---`;
  const blocks = parseMarkdown(md);
  assert.deepEqual(
    blocks.map((b) => b.type),
    ['heading', 'blockquote', 'ul', 'ol', 'code', 'hr'],
  );

  const codeBlock = blocks.find((b) => b.type === 'code');
  assert.equal(codeBlock?.type, 'code');
  if (codeBlock && codeBlock.type === 'code') {
    assert.equal(codeBlock.language, 'ts');
    assert.equal(codeBlock.code, 'const a = 1;');
  }
});

test('extractHeadings returns unique heading IDs and levels', () => {
  const headings = extractHeadings('# 概览\n\n## 核心原理\n\n### 实现细节');
  assert.equal(headings.length, 3);
  assert.deepEqual(
    headings.map((h) => h.level),
    [1, 2, 3],
  );
  assert.equal(new Set(headings.map((h) => h.id)).size, 3);
});

test('calculateReadingStats counts Chinese characters and English words accurately', () => {
  const stats = calculateReadingStats('# 标题\n这是一段用于测试阅读时长计算的中文与 TypeScript 文本。');
  assert.ok(stats.wordCount >= 18);
  assert.equal(stats.minutes, 1);
});

test('buildMarkdownExportFile formats frontmatter and body cleanly', () => {
  const file = buildMarkdownExportFile('测试文章', '工程笔记', '2026-12-14', '# 正文');
  assert.ok(file.includes('title: "测试文章"'));
  assert.ok(file.includes('category: "工程笔记"'));
  assert.ok(file.includes('# 正文'));
});
