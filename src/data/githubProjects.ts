import { GitHubProject } from '../types/blog';

/**
 * Public repositories from https://github.com/john-gmail
 * (private repositories are intentionally not listed on this public site).
 * Last synced: 2026-12-28.
 */
export const GITHUB_PROFILE_URL = 'https://github.com/john-gmail';

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    repo: 'kuaishou-yoola-plays',
    title: '快手 Yoola 互动玩法三款',
    description:
      '快手 Yoola 互动玩法三款竖屏原型：夜市摊主60秒、跨年倒数别手抖、春节红包雨大作战，含规则与发布流程资料。',
    language: 'HTML',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/kuaishou-yoola-plays',
    previewUrl: 'https://john-gmail.github.io/kuaishou-yoola-plays/',
    previewImage: './src/assets/images/project-kuaishou-yoola-plays.png',
    highlights: ['夜市摊主60秒', '跨年倒数别手抖', '春节红包雨大作战', '点开预览即可试玩'],
  },
  {
    repo: 'douyin-mini-sites',
    title: '抖音小站 · 5个互动站点',
    description:
      '抖音小站5个互动站点：今日好运签、城市漫游盲盒、早餐搭配师、节奏大师挑战、成语接龙擂台，含发布素材与申请审核指南。',
    language: 'HTML',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/douyin-mini-sites',
    previewUrl: 'https://john-gmail.github.io/douyin-mini-sites/',
    previewImage: './src/assets/images/project-douyin-mini-sites.png',
    highlights: ['今日好运签', '城市漫游盲盒', '早餐搭配师', '节奏大师挑战', '成语接龙擂台'],
  },
  {
    repo: 'growth',
    title: '个人成长站点（本站）',
    description:
      '个人成长站点：本站的源码，汇总独立 Web 产品、GitHub 公开项目与关联平台入口，带交互粒子场背景。',
    language: 'TypeScript',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/growth',
    previewUrl: 'https://john-gmail.github.io/growth/',
    previewImage: './src/assets/images/project-growth.png',
    highlights: ['React + Vite + TypeScript', '作品展厅', 'GitHub 项目模块'],
  },
  {
    repo: 'fighter',
    title: '霓虹星际战机 · Neon Starfighter',
    description:
      '霓虹赛博朋克风格的星际战机弹幕射击游戏，包含粒子爆炸特效、动态星空背景、多种敌机、道具升级、EMP 全屏清屏大招与纯代码合成的复古电子音效。',
    language: 'TypeScript',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/fighter',
    previewUrl: 'https://john-gmail.github.io/fighter/',
    previewImage: './src/assets/images/project-fighter.png',
    highlights: ['弹幕射击', '粒子爆炸特效', '道具升级', 'EMP 全屏大招'],
  },
];
