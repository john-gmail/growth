import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deletePlatformById,
  filterWorks,
  loadPersistedState,
  toggleThemeMode,
  upsertPlatform,
  validatePlatformInput,
} from './storage';
import { SEED_PLATFORMS, SEED_WORKS } from '../data/seed';
import { GITHUB_PROJECTS } from '../data/githubProjects';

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

test('filterWorks narrows collections accurately', () => {
  assert.equal(filterWorks(SEED_WORKS, '全部').length, SEED_WORKS.length);
  assert.equal(filterWorks(SEED_WORKS, 'MBTI 系列').length, 2);
  assert.equal(filterWorks(SEED_WORKS, '独立应用').length, 1);
  assert.equal(
    SEED_WORKS.some((work) => work.liveUrl.includes('mbti-tx')),
    false,
  );
});

test('GitHub projects list public john-gmail repos with previews', () => {
  assert.ok(GITHUB_PROJECTS.length >= 6);
  for (const project of GITHUB_PROJECTS) {
    assert.ok(project.repoUrl.startsWith('https://github.com/john-gmail/'));
  }
  const previews = GITHUB_PROJECTS.filter((project) => project.previewUrl);
  assert.ok(previews.length >= 6);
  for (const project of previews) {
    assert.ok(project.previewUrl?.startsWith('https://john-gmail.github.io/'));
  }
  const miniGames = GITHUB_PROJECTS.find((project) => project.repo === 'mini-games');
  assert.equal(miniGames?.previewUrl, 'https://john-gmail.github.io/mini-games/');
  const nienie = GITHUB_PROJECTS.find((project) => project.repo === 'nienie');
  assert.equal(nienie?.previewUrl, 'https://john-gmail.github.io/nienie/');
  const growth = GITHUB_PROJECTS.find((project) => project.repo === 'growth');
  assert.equal(growth?.previewUrl, 'https://john-gmail.github.io/growth/');
  const fighter = GITHUB_PROJECTS.find((project) => project.repo === 'fighter');
  assert.equal(fighter?.previewUrl, 'https://john-gmail.github.io/fighter/');
});

test('theme mode toggles cleanly and defaults to dark', () => {
  assert.equal(loadPersistedState().theme, 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});
