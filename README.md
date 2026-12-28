# JOHN JIAO — 个人成长站点（growth）

个人站点：汇总独立 Web 产品、GitHub 公开项目与关联平台入口，支持黑白双主题切换与交互粒子场背景。

- 预览站点：https://john-gmail.github.io/growth/
- 仓库：https://github.com/john-gmail/growth
- GitHub 主页：https://github.com/john-gmail

## 站点模块

- **首页**：精选作品、GitHub 项目（含在线预览）、关联平台
- **作品**：MBTI 系列与 LX 独立站点展厅
- **GitHub 项目**：github.com/john-gmail 的公开仓库与在线预览
- **连接**：关联平台管理

> 2026-12-28 更新：已去掉「思考录」模块（文章列表、阅读页、Markdown 写作台），首页原思考录位置改为「GitHub 项目」模块，并新增独立的 GitHub 项目页。

## GitHub 公开项目与预览

| 项目 | 说明 | 在线预览 |
| --- | --- | --- |
| [mini-games](https://github.com/john-gmail/mini-games) | 抖音小站游戏馆 · AGY POCKET：24 款可试玩抖音休闲小游戏、筛选试听与源码导出 | https://john-gmail.github.io/mini-games/ |
| [nienie](https://github.com/john-gmail/nienie) | 星云捏捏 · Nebula Gel：竖屏流体凝胶拉丝解压小游戏，含连击狂热与图鉴收集 | https://john-gmail.github.io/nienie/ |
| [fighter](https://github.com/john-gmail/fighter) | 霓虹星际战机 Neon Starfighter 弹幕射击游戏 | https://john-gmail.github.io/fighter/ |
| [kuaishou-yoola-plays](https://github.com/john-gmail/kuaishou-yoola-plays) | 快手 Yoola 互动玩法三款：夜市摊主60秒、跨年倒数别手抖、春节红包雨大作战 | https://john-gmail.github.io/kuaishou-yoola-plays/ |
| [douyin-mini-sites](https://github.com/john-gmail/douyin-mini-sites) | 抖音小站5个：今日好运签、城市漫游盲盒、早餐搭配师、节奏大师挑战、成语接龙擂台 | https://john-gmail.github.io/douyin-mini-sites/ |
| [growth](https://github.com/john-gmail/growth) | 本站源码（React + Vite + TypeScript，支持黑白双主题） | https://john-gmail.github.io/growth/ |

项目数据维护在 `src/data/githubProjects.ts`，只收录公开仓库；私有仓库不展示在本站。

## 本地开发

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm run lint   # tsc --noEmit
```
