import { GitHubProject } from '../types/blog';

/**
 * Public repositories from https://github.com/john-gmail
 * (private repositories are intentionally not listed on this public site).
 * Last synced: 2026-12-28.
 */
export const GITHUB_PROFILE_URL = 'https://github.com/john-gmail';

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    repo: 'mini-games',
    title: '抖音小站游戏馆 · AGY POCKET',
    description:
      '精选 24 款可试玩抖音休闲小游戏馆，支持按类型与画风筛选、音效试听、在线试玩，以及一键导出完整站点源码与抖音小游戏发布流程文档。',
    language: 'TypeScript',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/mini-games',
    previewUrl: 'https://john-gmail.github.io/mini-games/',
    previewImage: './src/assets/images/project-mini-games.png',
    highlights: ['24 款休闲小游戏', '在线试玩与音效试听', '画风与玩法筛选', '源码与发布指南导出'],
  },
  {
    repo: 'nienie',
    title: '星云捏捏 · Nebula Gel',
    description:
      '竖屏解压拉丝星云凝胶小游戏，单手拖拉触发流体物理形变、连击狂热与星云图鉴收集，支持抖音小站单文件打包与离线运行。',
    language: 'TypeScript',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/nienie',
    previewUrl: 'https://john-gmail.github.io/nienie/',
    previewImage: './src/assets/images/project-nienie.png',
    highlights: ['流体凝胶物理形变', '单手拉丝解压挑战', '连击狂热与图鉴收集', '抖音小站单文件打包'],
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
      '个人成长站点：本站的源码，支持黑白双主题切换与交互粒子场背景，汇总独立 Web 产品、GitHub 公开项目实景预览与关联平台入口。',
    language: 'TypeScript',
    updatedAt: '2026-12-28',
    repoUrl: 'https://github.com/john-gmail/growth',
    previewUrl: 'https://john-gmail.github.io/growth/',
    previewImage: './src/assets/images/project-growth.png',
    highlights: ['React + Vite + TypeScript', '黑白双主题切换', '作品实景展厅', 'GitHub 项目模块'],
  },
];
