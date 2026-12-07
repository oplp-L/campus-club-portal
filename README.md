# 百团大战 · 学生社团联合会门户

一个以校园社团纳新为主题的静态门户网站，包含首页、社团大全、活动风采、在线报名、社联专区、关于社联、精彩瞬间和宣传片共 8 个页面。

项目使用原生 HTML5、CSS3 和 JavaScript（ES6）开发，不依赖任何框架或构建工具，双击 `index.html` 即可在浏览器中打开。

> 说明：站内的社团、活动、人员均为虚构或脱敏数据，不包含真实个人信息。所有表单均为纯前端演示，不会向任何服务器发送或存储数据。

## 页面预览

> 以下截图来自本地实际运行效果，桌面端 1440 × 900，未做额外美化。

| 首页首屏 | 五大门派分类 |
| --- | --- |
| ![首页首屏](docs/screenshots/home-hero.webp) | ![五大门派分类](docs/screenshots/home-stats.webp) |
| **社团大全** | **社团详情弹窗** |
| ![社团大全](docs/screenshots/clubs.webp) | ![社团详情弹窗](docs/screenshots/club-modal.webp) |
| **纳新报名** | **精彩瞬间** |
| ![纳新报名](docs/screenshots/join.webp) | ![精彩瞬间](docs/screenshots/gallery.webp) |

## 功能特性

- 全屏自动轮播、无缝滚动公告、数字增长看板
- 17 个社团的分类筛选、关键词搜索、排序与详情弹窗
- 全年活动日程表，悬停行自动轮播现场图片
- 23 项纳新报名表，18 条前端校验，文件本地预览与报名编号
- 独立的社联干事报名通道，部门卡片与表单联动
- 纯 CSS 多列瀑布流图库，主题 × 社团双维度筛选与灯箱浏览
- 本地 MP4 宣传片，支持 iframe 嵌入
- 响应式布局，适配桌面、平板和手机

## 页面一览

| 页面 | 文件 | 主要内容 |
|---|---|---|
| 首页 | `index.html` | 轮播、公告、数据看板、分类、人气榜、Bento 网格 |
| 社团大全 | `clubs.html` | 17 个社团卡片墙、筛选、搜索、排序、详情弹窗 |
| 活动风采 | `activities.html` | 全年日程、社团时间表、活动时间线、宣传片 |
| 纳新报名 | `join.html` | 报名流程、合并表格、完整报名表单 |
| 社联专区 | `union.html` | 社联介绍、六大部门、干事招新与报名 |
| 关于社联 | `about.html` | 组织架构、人员名册、品牌活动、章程、荣誉墙、FAQ |
| 精彩瞬间 | `gallery.html` | 瀑布流图库、双维度筛选、灯箱 |
| 宣传片 | `video.html` | 本地视频播放器，被活动页以 iframe 嵌入 |

## 技术栈

- HTML5：语义化标签、表格跨行跨列、完整表单控件、`video`、`iframe`
- CSS3：Flex / Grid 布局、CSS 变量、媒体查询、动画与过渡、多列布局、玻璃拟态
- JavaScript：DOM 渲染、事件委托、定时器、`IntersectionObserver`、`requestAnimationFrame`、正则校验、`FileReader`、`localStorage` 之外的无后端纯静态交互

## 目录结构

```text
.
├── index.html
├── clubs.html
├── activities.html
├── join.html
├── union.html
├── about.html
├── gallery.html
├── video.html
├── css/
│   ├── style.css          # 全站公共设计系统
│   ├── index.css
│   ├── clubs.css
│   ├── activities.css
│   ├── join.css
│   ├── union.css
│   ├── about.css
│   ├── gallery.css
│   └── video.css
├── js/
│   ├── data.js            # 全站数据
│   ├── main.js            # 公共导航 / 页脚注入与通用交互
│   ├── index.js
│   ├── clubs.js
│   ├── activities.js
│   ├── join.js
│   ├── union.js
│   ├── about.js
│   └── gallery.js
├── images/                # 轮播、社团封面、活动、图库
├── video/promo.mp4        # 本地宣传片
├── docs/screenshots/      # README 页面预览截图
├── README.md
└── .gitignore
```

## 本地运行

直接双击 `index.html` 即可。

如果希望以 HTTP 方式预览（推荐，避免个别浏览器对本地文件的限制）：

```bash
# 在项目根目录执行
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 数据驱动

全站内容集中在 `js/data.js` 的 `SITE` 对象中，包括社团、活动、日程、图库、轮播、荣誉和人员数据。页面只负责把数据渲染成 DOM，修改内容通常只需要改 `data.js`。

## 部署到 GitHub Pages

1. 将本仓库推送到 GitHub。
2. 打开仓库的 **Settings → Pages**。
3. Source 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`。
4. 保存后等待片刻，即可通过 `https://<用户名>.github.io/<仓库名>/` 访问。

## 图片与版权说明

页面图片来自高校官网公开活动新闻图与免费图库（Unsplash、Mixkit 等），仅用于学习与作品演示，版权归原作者及原单位所有，请勿用于商业用途。如有侵权，请联系删除。

> 注意：MIT 许可证只覆盖本项目编写的代码与文案，**不覆盖上述图片素材**。

## 许可证

本项目代码采用 [MIT License](LICENSE) 许可，可自由使用、修改、分发，保留版权声明即可。
