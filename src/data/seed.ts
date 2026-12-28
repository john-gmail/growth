import { SocialPlatform, WorkItem } from '../types/blog';

export const HERO_VISUAL_URL = './src/assets/images/hero_orbital_studio_1797300665025.jpg';

export const SEED_WORKS: WorkItem[] = [
  {
    id: 'work-mbti-main',
    title: 'MBTI 人格洞察测评',
    subtitle: 'mbti.niulai.hk · 面向深度自我探索的线上性格分析平台',
    category: 'MBTI 系列',
    year: '2026',
    role: '独立开发与体验设计',
    featured: true,
    span: 'wide',
    image: './src/assets/images/work_spatial_os_1797300664353.jpg',
    summary:
      '构建结构清晰、反馈即时的在线 MBTI 人格测试体验，涵盖完整维度题库、实时进度追踪与多维度性格特征解读，帮助访客快速定位认知偏好与沟通风格。',
    highlights: [
      '流畅无阻的答题交互与响应式布局，兼顾桌面端与移动端阅读体验',
      '围绕四维偏好生成清晰易懂的性格画像与成长建议',
      '轻量化前端架构，秒级加载并支持便捷分享结果',
    ],
    stack: ['mbti.niulai.hk', 'Web App', 'TypeScript', 'Interactive UI'],
    liveUrl: 'https://mbti.niulai.hk',
    repoUrl: 'https://github.com/jiaojinqian',
  },
  {
    id: 'work-mbti-v1',
    title: 'MBTI 轻享交互测评',
    subtitle: 'mbti1.niulai.hk · 极速上手的轻量化性格测评版本',
    category: 'MBTI 系列',
    year: '2026',
    role: '全栈实现与界面打磨',
    featured: true,
    span: 'standard',
    image: './src/assets/images/work_neural_synth_1797300664880.jpg',
    summary:
      '围绕“更短决策路径与更低认知负担”打造的精简版 MBTI 测评站点，优化题目节奏与选项反馈，让用户在碎片时间内即可获得结构化人格分析。',
    highlights: [
      '精炼流畅的答题节奏设计，显著提升完整作答率',
      '针对移动触摸交互深度调优，单手即可顺滑完成测试',
      '独立部署与高可用访问，随时打开即刻体验',
    ],
    stack: ['mbti1.niulai.hk', 'Lightweight UX', 'Responsive Web'],
    liveUrl: 'https://mbti1.niulai.hk',
    repoUrl: 'https://github.com/jiaojinqian',
  },
  {
    id: 'work-mbti-tx',
    title: 'MBTI 视觉动效版',
    subtitle: 'mbti-tx.niulai.hk · 强化视觉表现与动态过渡的测评实验',
    category: 'MBTI 系列',
    year: '2026',
    role: '视觉动效与前端工程',
    featured: true,
    span: 'standard',
    image: './src/assets/images/work_kinetic_type_1797300664742.jpg',
    summary:
      '将更具冲击力的动效语言与场景氛围融入性格测评流程，通过流畅的转场动画与精致的视觉反馈，让每一次选择都富有仪式感与沉浸感。',
    highlights: [
      '细腻的题目切换动效与结果页视觉呈现，增强探索乐趣',
      '高性能硬件加速动画，在不同分辨率下保持丝滑帧率',
      '支持即时在线访问体验完整交互效果',
    ],
    stack: ['mbti-tx.niulai.hk', 'Motion UI', 'Visual Design'],
    liveUrl: 'https://mbti-tx.niulai.hk',
    repoUrl: 'https://github.com/jiaojinqian',
  },
  {
    id: 'work-lx-app',
    title: 'LX 独立应用空间',
    subtitle: 'lx.niulai.hk · 面向日常效率与创意探索的线上独立站点',
    category: '独立应用',
    year: '2026',
    role: '产品构思与独立开发',
    featured: true,
    span: 'wide',
    image: './src/assets/images/work_quantum_viz_1797300666578.jpg',
    summary:
      '独立构思并上线运行的 Web 应用项目，聚焦简洁直观的交互体验与稳定快速的响应表现，持续迭代功能并探索更多实用数字工具形态。',
    highlights: [
      '从产品定义、视觉规范到线上部署的全链路独立构建',
      '克制简洁的信息结构，聚焦核心交互效率',
      '持续在线迭代演进，支持随时访问体验最新版本',
    ],
    stack: ['lx.niulai.hk', 'Full-Stack Web', 'Independent Product'],
    liveUrl: 'https://lx.niulai.hk',
    repoUrl: 'https://github.com/jiaojinqian',
  },
];

export const SEED_PLATFORMS: SocialPlatform[] = [
  {
    id: 'platform-github',
    name: 'GitHub (jiaojinqian)',
    kind: 'github',
    handle: '@jiaojinqian',
    url: 'https://github.com/jiaojinqian',
    description: '开源项目仓库、技术实验代码与日常工程实践沉淀。',
    activityNote: '开源代码与项目持续更新',
    showOnHome: true,
  },
  {
    id: 'platform-github-john',
    name: 'GitHub (john-gmail)',
    kind: 'github',
    handle: '@john-gmail',
    url: 'https://github.com/john-gmail',
    description: '独立开源代码仓库、实用开发工具与站点源码合集。',
    activityNote: '开源项目与代码归档',
    showOnHome: true,
  },
  {
    id: 'platform-email',
    name: 'Email',
    kind: 'email',
    handle: 'jiaobq123@gmail.com',
    url: 'mailto:jiaobq123@gmail.com',
    description: '项目合作、技术交流或任何想法，欢迎随时来信联系。',
    activityNote: '直接邮件联络入口',
    showOnHome: true,
  },
];
