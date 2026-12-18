import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deleteArticleById,
  deletePlatformById,
  filterArticles,
  filterWorks,
  upsertArticle,
  upsertPlatform,
  validateArticleInput,
  validatePlatformInput,
} from './storage';
import { SEED_ARTICLES, SEED_PLATFORMS, SEED_WORKS } from '../data/seed';

test('validateArticleInput rejects missing title or content', () => {
  assert.ok(
    validateArticleInput({
      title: '   ',
      summary: '',
      category: '工程笔记',
      content: '# Hello',
      status: 'published',
    }),
  );
  assert.ok(
    validateArticleInput({
      title: '标题',
      summary: '',
      category: '工程笔记',
      content: '  ',
      status: 'published',
    }),
  );
  assert.equal(
    validateArticleInput({
      title: '有效标题',
      summary: '摘要',
      category: '工程笔记',
      content: '# 内容',
      status: 'published',
    }),
    null,
  );
});

test('upsertArticle creates new article at top and updates existing article in place', () => {
  const { articles: afterCreate, saved } = upsertArticle(
    SEED_ARTICLES,
    {
      title: '全新深度思考',
      summary: '',
      category: '独立思考',
      content: '# 引言\n这是正文内容测试。',
      status: 'published',
    },
    '2026-12-14',
  );

  assert.equal(afterCreate.length, SEED_ARTICLES.length + 1);
  assert.equal(afterCreate[0].id, saved.id);
  assert.ok(saved.summary.includes('引言'));

  const { articles: afterUpdate } = upsertArticle(
    afterCreate,
    {
      id: saved.id,
      title: '修订后的深度思考',
      summary: '自定义摘要',
      category: '系统架构',
      content: '# 更新正文',
      status: 'draft',
    },
    '2026-12-15',
  );

  assert.equal(afterUpdate.length, afterCreate.length);
  assert.equal(afterUpdate[0].title, '修订后的深度思考');
  assert.equal(afterUpdate[0].status, 'draft');

  const afterDelete = deleteArticleById(afterUpdate, saved.id);
  assert.equal(afterDelete.length, SEED_ARTICLES.length);
});

test('validatePlatformInput and upsertPlatform manage linked social platforms', () => {
  assert.ok(
    validatePlatformInput({
      name: 'GitHub',
      kind: 'github',
      handle: '@jiaojinqian',
      url: 'ftp://invalid.url',
      description: '',
      activityNote: '',
      showOnHome: true,
    }),
  );

  assert.equal(
    validatePlatformInput({
      name: 'Dribbble',
      kind: 'dribbble',
      handle: '@jiaojinqian',
      url: 'https://dribbble.com/jiaojinqian',
      description: '视觉作品集',
      activityNote: '每周更新',
      showOnHome: true,
    }),
    null,
  );

  const { platforms: added, saved } = upsertPlatform(SEED_PLATFORMS, {
    name: 'Dribbble',
    kind: 'dribbble',
    handle: '@jiaojinqian',
    url: 'https://dribbble.com/jiaojinqian',
    description: '视觉作品集',
    activityNote: '每周更新',
    showOnHome: true,
  });

  assert.equal(added.length, SEED_PLATFORMS.length + 1);
  assert.equal(added[added.length - 1].name, 'Dribbble');

  const removed = deletePlatformById(added, saved.id);
  assert.equal(removed.length, SEED_PLATFORMS.length);
});

test('filterWorks and filterArticles narrow collections accurately', () => {
  assert.equal(filterWorks(SEED_WORKS, '全部').length, SEED_WORKS.length);
  assert.equal(filterWorks(SEED_WORKS, 'MBTI 系列').length, 3);
  assert.equal(filterWorks(SEED_WORKS, '开源项目').length, 2);

  const matchingArticles = filterArticles(SEED_ARTICLES, '全部', 'Markdown');
  assert.ok(matchingArticles.length >= 1);
  assert.equal(filterArticles(SEED_ARTICLES, '工程笔记', '').length, 1);
});
