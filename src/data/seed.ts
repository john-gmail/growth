import { Article, SocialPlatform, WorkItem } from '../types/blog';

export const HERO_VISUAL_URL = '/src/assets/images/hero_orbital_studio_1797300665025.jpg';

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
    image: '/src/assets/images/work_spatial_os_1797300664353.jpg',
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
    image: '/src/assets/images/work_neural_synth_1797300664880.jpg',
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
    image: '/src/assets/images/work_kinetic_type_1797300664742.jpg',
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
    image: '/src/assets/images/work_quantum_viz_1797300666578.jpg',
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
  {
    id: 'work-github-oss',
    title: 'GitHub 开源项目 · jiaojinqian',
    subtitle: 'github.com/jiaojinqian · 开源代码仓库、工程实验与技术沉淀',
    category: '开源项目',
    year: '2026',
    role: '开源作者与维护者',
    featured: true,
    span: 'standard',
    image: HERO_VISUAL_URL,
    summary:
      '汇总在 github.com/jiaojinqian 持续维护的开源项目、前端交互实验、工具脚本与技术实践记录，欢迎浏览全部代码仓库或参与协作。',
    highlights: [
      '集中呈现 jiaojinqian 名下公开代码仓库、实验原型与开源贡献',
      '涵盖 Web 应用架构、交互动画组件与效率工具实践',
      '点击即可直达 GitHub 主页查看最新提交与仓库列表',
    ],
    stack: ['github.com/jiaojinqian', 'Open Source', 'TypeScript', 'Web'],
    liveUrl: 'https://github.com/jiaojinqian?tab=repositories',
    repoUrl: 'https://github.com/jiaojinqian',
  },
  {
    id: 'work-github-john-gmail',
    title: 'GitHub 开源项目 · john-gmail',
    subtitle: 'github.com/john-gmail · 独立开源代码仓库与项目实践合集',
    category: '开源项目',
    year: '2026',
    role: '开源作者与维护者',
    featured: true,
    span: 'standard',
    image: '/src/assets/images/work_spatial_os_1797300664353.jpg',
    summary:
      '收录在 github.com/john-gmail 发布的开源作品、工具实验与代码仓库，与主账号项目共同构成完整的个人技术与代码档案。',
    highlights: [
      '完整展示 john-gmail 账号下的公开代码与独立项目成果',
      '持续沉淀实用开发工具、站点源码与实验性原型',
      '点击即可直达 GitHub 仓库列表浏览源码与提交记录',
    ],
    stack: ['github.com/john-gmail', 'Open Source', 'Repositories', 'Web'],
    liveUrl: 'https://github.com/john-gmail?tab=repositories',
    repoUrl: 'https://github.com/john-gmail',
  },
];

export const SEED_ARTICLES: Article[] = [
  {
    id: 'article-kinetic-dark-interfaces',
    title: '克制的未来感：暗黑界面中的物理微交互设计原则',
    summary:
      '真正高级的科技感从不依赖刺眼的霓虹堆砌，而是源于准确的光学层次、低于 200ms 的物理阻尼反馈，以及为内容让路的深空留白。',
    category: '交互美学',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    featured: true,
    status: 'published',
    content: `# 克制的未来感：暗黑界面中的物理微交互设计原则

在构建个人数字空间时，很多人误以为“科技感”等于高饱和的荧光边框与无休止的闪烁。但当我们观察精密相机、天文望远镜控制台或极简工业合成器时，会发现真正的精密感恰恰相反：**深邃、安静、只有在交互发生的瞬间才展现锋芒**。

## 1. 光学层级优于边框堆砌

在纯黑或曜石黑（\`#050507\`）画布上，眼睛对亮度变化的敏感度远高于浅色界面。与其用厚重的描边切割画面，不如用细微的材质反光与指针追踪高光来暗示边界。

> 好的暗黑界面像一间灯光精准的暗房：画布退入虚空，光只落在作品和正在被阅读的文字上。

## 2. 低于 200ms 的物理反馈闭环

所有高频交互——卡片微倾、按钮按压、页面切换——都应当只动画化 \`transform\` 与 \`opacity\`，确保全程停留在浏览器合成层运行。

\`\`\`ts
// 基于阻尼弹簧的指针微倾计算
export function computeTilt(offsetX: number, offsetY: number, maxDeg = 6) {
  const rotateY = offsetX * maxDeg;
  const rotateX = -offsetY * maxDeg;
  return {
    transform: \`perspective(900px) rotateX(\${rotateX.toFixed(2)}deg) rotateY(\${rotateY.toFixed(2)}deg)\`,
  };
}
\`\`\`

## 3. 让粒子场成为空间呼吸，而非视觉噪音

背景粒子系统应当具备明确的空间隐喻：

- **默认态保持低对比度**：像深空中的微尘，绝不与正文争夺阅读焦点。
- **光标接近时产生引力连线**：让访客在无意移动鼠标时感受到界面的“生命感”。
- **页面切换时触发跃迁加速**：把孤立的路由切换变成一次顺滑的空间滑行。

当你拿掉一切多余的装饰，只保留真实可交互的物理秩序，界面本身就会成为你最好的作品。`,
  },
  {
    id: 'article-markdown-second-brain',
    title: '为什么我坚持用纯文本与 Markdown 沉淀十年思考',
    summary:
      '工具会迭代，平台会沉浮，唯独结构清晰、零厂商锁定的 Markdown 文档能够穿越周期，成为独立创造者最可靠的数字资产。',
    category: '独立思考',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: true,
    status: 'published',
    content: `# 为什么我坚持用纯文本与 Markdown 沉淀十年思考

过去十年间，我迁移过至少七款笔记软件与博客系统。每次迁移都会丢失排版、断链图片或私有块格式。最终留下来、随时可以打开阅读并二次发布的，永远是文件夹里那些朴素的 \`.md\` 纯文本。

## Markdown 的三种不可替代性

1. **心流不中断**：双手不必离开键盘主区，\`#\`、\`**\`、\`>\` 与代码块语法让思维与结构同步成型。
2. **极简语法，丰富表达**：它天然约束你回归内容本身——标题层级、引用、列表和代码片段已足够承载 95% 的深度表达。
3. **可移植的长期主义**：任何时代、任何设备、任何静态站点或自建博客，都能在毫秒间将它渲染成优雅的版式。

## 写作台的设计初衷

在这座个人站点里，我直接内建了实时分栏 **Markdown 写作台**：

- 左侧保留纯粹的等宽编辑区与高频快捷工具条
- 右侧实时映射最终发布版式与阅读时长估算
- 支持一键导出标准 \`.md\` 文件，随时同步到 GitHub 仓库或本地备份

> 写作不是把已经想清楚的东西抄下来，而是通过文字把模糊的直觉锻造成清晰的模型。`,
  },
  {
    id: 'article-canvas-particle-perf',
    title: '手写 3D 透视粒子引擎：在 60fps 与低功耗之间找平衡',
    summary:
      '拆解一套不依赖重型 WebGL 框架的 Canvas 2D 伪三维粒子场实现，涵盖透视投影、空间连线裁剪、冲击波脉冲与离屏休眠策略。',
    category: '工程笔记',
    publishedAt: '2026-11-12',
    updatedAt: '2026-11-12',
    featured: false,
    status: 'published',
    content: `# 手写 3D 透视粒子引擎：在 60fps 与低功耗之间找平衡

很多时候，为个人博客引入数兆体积的 3D 引擎并不划算。借助轻量的透视投影数学公式与 HTML5 Canvas 2D，我们仅需不到 200 行 TypeScript 就能构建出丝滑且极具空间纵深的粒子星场。

## 核心透视投影公式

每个粒子维护三维坐标 \`(x, y, z)\`，通过焦距 \`focalLength\` 投影到二维视口：

\`\`\`ts
const scale = focalLength / (focalLength + particle.z);
const screenX = centerX + particle.x * scale;
const screenY = centerY + particle.y * scale;
const radius = Math.max(0.6, particle.baseSize * scale);
\`\`\`

## 三个立竿见影的性能细节

- **限制最大设备像素比**：将 \`devicePixelRatio\` 钳制在合理范围，避免高分屏填充像素暴涨。
- **距离平方比较**：计算粒子邻域连线时始终比较 \`dx * dx + dy * dy < maxDistSq\`，省去大量 \`Math.sqrt\` 调用。
- **尊重系统减动效偏好**：检测 \`prefers-reduced-motion: reduce\`，自动切换为静态星图渲染，兼顾无障碍与笔记本续航。

技术实现的优雅，往往藏在用户察觉不到的功耗与帧率曲线里。`,
  },
  {
    id: 'article-independent-web-presence',
    title: '在算法分发时代，重建一座属于自己的数字主场',
    summary:
      'X、GitHub、Instagram 与 Facebook 各自连接不同的社群，而个人博客应当成为汇聚所有作品、长文与外部入口的中心枢纽。',
    category: '系统架构',
    publishedAt: '2026-10-25',
    updatedAt: '2026-10-25',
    featured: false,
    status: 'published',
    content: `# 在算法分发时代，重建一座属于自己的数字主场

社交平台擅长即时传播与碰撞灵感，但信息流天生容易遗忘。一条精心打磨的动态，在 48 小时后就会沉入时间线底部。

## 中心辐射型个人数字矩阵

我习惯将自己的线上足迹划分为两个互补的层次：

1. **中心主场（本站）**：沉淀系统化的作品案例、长周期思考文章以及完整个人联络方式，不受任何平台排版与算法限制。
2. **前沿触点（外部社交矩阵）**：在 **GitHub** 分享开源项目与代码，在 **X** 记录实时思考与动态，在 **Instagram** 留存影像瞬间，在 **Facebook** 保持朋友与社群连接。

这种架构让每一次短内容的曝光，最终都能回到一个清晰、完整且完全由你掌控的个人空间。`,
  },
];

export const SEED_PLATFORMS: SocialPlatform[] = [
  {
    id: 'platform-github',
    name: 'GitHub',
    kind: 'github',
    handle: '@jiaojinqian',
    url: 'https://github.com/jiaojinqian',
    description: '开源项目仓库、技术实验代码与日常工程实践沉淀。',
    activityNote: '开源代码与项目持续更新',
    showOnHome: true,
  },
  {
    id: 'platform-x',
    name: 'X (Twitter)',
    kind: 'x',
    handle: '@johnjiao123',
    url: 'https://x.com/johnjiao123',
    description: '实时分享产品思考、技术动态与独立项目进展。',
    activityNote: '日常观点与灵感同步',
    showOnHome: true,
  },
  {
    id: 'platform-instagram',
    name: 'Instagram',
    kind: 'instagram',
    handle: '@johnjiao123',
    url: 'https://www.instagram.com/johnjiao123/',
    description: '记录生活影像、视觉观察与个人日常片段。',
    activityNote: '视觉记录与生活动态',
    showOnHome: true,
  },
  {
    id: 'platform-facebook',
    name: 'Facebook',
    kind: 'facebook',
    handle: 'john.jiao.79',
    url: 'https://www.facebook.com/john.jiao.79',
    description: '朋友互动、社群交流与个人动态分享主页。',
    activityNote: '个人主页与社交联络',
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
    showOnHome: false,
  },
];
