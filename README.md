# 个人站 · 使用说明

一个不用框架的个人站：首页（文章 + Demo）＋ 文章页 ＋ Demo 页。
所有内容都在 **`content/content.js`** 一个文件里，改完刷新就生效。

```
index.html                 首页
content/content.js         ← 你以后只改这个
assets/style.css           首页样式（配色、字号、间距都在最上面的变量里）
assets/page.css            文章页 / Demo 页样式
assets/app.js              把 content.js 的内容渲染成页面
assets/placeholder.svg     图片占位图
articles/user-research.html 长文示例（带表格、访谈对话、参考资料）
articles/cheaper-models-harder-pm.html 带配图的文章示例（图存 articles/img/cheaper-models-harder-pm/）
articles/img/<文章短名>/   正文配图，按 01、02 顺序命名
articles/_模板.html        新文章从这里复制
demos/weihao-yun-preaudit.html  Demo：危好运 · 运输预审工作台
demos/xindongwang-sales.html    Demo：新冻网 · 智能销售工作台
demos/covers/               Demo 封面截图（16:10 webp，卡片里显示成浏览器小窗，可选）
demos/play.html             点 Demo 卡片时的加载幕布 + 模糊对焦播放页（通用，不需要改）
demos/_模板.html           新 Demo 从这里复制
```

双击 `index.html` 就能看，不需要起服务器。

---

## 线上访问（GitHub Pages）

- 线上地址：<https://www.yuanliangwen.com/>（`yuanliangwen.com` 与 `6qianchang.github.io` 都会跳到这里，已强制 HTTPS）
- 源码仓库：<https://github.com/6qianchang/6qianchang.github.io>（公开仓库，`main` 分支根目录即发布源）
- 域名解析（阿里云云解析 DNS）：`www` 走 CNAME 指向 `6qianchang.github.io`；`@` 的四条 A 记录指向 GitHub Pages IP（185.199.108–111.153）；MX / TXT / mail 等邮箱记录保持不动
- 更新方式：本地改完（改 `content/content.js`、加文章 / Demo 文件）后，在项目目录执行：

  ```bash
  git add -A
  git commit -m "更新内容"
  git push
  ```

  推送后 GitHub Pages 会自动重新发布，通常一两分钟生效；线上地址不变。

---

## 加一篇文章

1. 复制 `articles/_模板.html`，改名成英文短名，比如 `articles/my-post.html`。
2. 打开它，改 `<title>`、日期、标题、导语、正文。
3. 打开 `content/content.js`，在 `posts` 里复制一段，改成：

```js
{
  date: "2027.01",                       // 显示在列表左边
  title: "文章标题",
  excerpt: "一句话摘要，一行就够",        // 不想要就删掉这行
  tags: ["随笔"],
  href: "articles/my-post.html",         // 留空 "" 就是"写作中"的占位
},
```

4. 打开 `assets/archive.js`，把这篇的短名加进 `CATS` 里对应的一条主线（`judge` / `build` / `cost` / `org`）。**没加的话会默认算进「交付」**，归档页的筛选计数会跟着错。

### 正文里可以直接用的排版元件

样式都写在 `assets/page.css`，抄标签就行，不用自己写 CSS：

| 元件 | 写法 | 长什么样 |
| --- | --- | --- |
| 小标题 | `<h2>` / `<h3>` | h2 前面有橘色圆点，用于「一、二、三」；h3 是加粗小节 |
| 加粗强调 | `<strong>` | 加粗、颜色变深 |
| 荧光笔 | `<em>` | 橘色底纹划在文字下半截，跨行也正确 |
| 大引文 | `<blockquote>` | 左侧橘色竖线 + 衬线大字，用于关键结论 |
| 列表 | `<ul>` / `<ol>` | 圆点 / 数字，数字是灰色的 |
| 表格 | `<table>` + `<thead>` + `<tbody>` | 表头等宽小字、首列加粗、行间细线，窄屏可横向滚动 |
| 对话 | `<div class="dialogue dialogue--good">` | 访谈、问答对照；`--good` 是暖色（推荐做法），`--bad` 是灰色（错误示范） |
| 说明块 | `<p class="prose-note">` | 灰色圆角底，用于免责说明、旁注 |
| 交付物 | `<p class="deliverable">输出 · 《XXX》</p>` | 左侧橘色细竖线的等宽小字 |
| 分隔 | `<hr>` | 居中短横线 |
| 代码 | `<pre><code>` | 深色卡片 |
| 配图 | `<figure><img src="img/文章短名/01.webp" width="1080" height="608" alt="..."></figure>` | 与正文同宽、16px 圆角；图存 `articles/img/<文章短名>/` |

配图建议：宽度压到 1080px 以内、存 webp（一张 50–80KB 就够），`width` / `height` 写上原图宽高以免加载时跳动。别只写 `max-width:100%` 不给 `height:auto`，否则图会被压扁——这条已经写在 `page.css` 里，抄标签就行。

对话块的结构：

```html
<div class="dialogue dialogue--good">
  <span class="dialogue__label">更合适的问法</span>
  <div class="dialogue__line">
    <span class="dialogue__who">产品经理</span>
    <p>你能回忆一下，上一次打开这个 App 是想做什么吗？</p>
  </div>
  <div class="dialogue__line">
    <span class="dialogue__who">用户</span>
    <p>想找本小说看。</p>
  </div>
</div>
```

如果是转载别人的文章，在 `.post-foot` 里放一条来源说明：

```html
<p class="post-source">
  本文首发于微信公众号 <strong>XXX</strong>，2026 年 11 月 13 日。
  <a href="原文链接">查看原文 ↗</a>
</p>
```

## 加一个 Demo

1. 复制 `demos/_模板.html`，改名，比如 `demos/clock.html`。
2. 内容写进 `<div class="demo-stage-full">` 里（canvas / svg / iframe 都行），脚本写在页面底部。
3. 在 `content/content.js` 的 `demos` 里加一条：

```js
{
  title: "Clock",
  desc: "一句话说明它在做什么。",
  tags: ["Canvas", "交互"],
  href: "demos/clock.html",
  cover: "demos/covers/clock.webp",      // 可选：16:10 截图；不填就显示渐变色块
  code: "",                              // 有源码地址就填，没有就留空
  tone: ["#EBD2AE", "#B0C9D5"],          // 卡片预览块的渐变色
},
```

`cover` 建议用 1280×800 左右截取 Demo 全屏、导出 webp，存到 `demos/covers/<短名>.webp`。有了它，卡片顶部会在渐变底上显示一扇 mini 浏览器小窗；悬停时小窗轻轻上浮、画面微放大。

### 点击卡片时的入场动画（通用，自动生效）

`href` 照旧写 Demo 的真实路径即可。首页卡片被点击时，`assets/app.js` 会自动改走 `demos/play.html?d=文件名`：

1. 先显示一张与站点同色系的幕布（标题、说明、细进度线），颜色取自 `demos[].tone`
2. Demo 在隐藏的 iframe 里加载，加载完成后整屏从 `模糊 18px + 轻微放大` 慢慢对焦到清晰，约 1.3 秒
3. 幕布显示至少约 0.42 秒，网络慢时最多等 1.8 秒就强制显现；点一下或按任意键可跳过等待
4. 开启「减少动态效果」的系统会跳过模糊，只做短淡入

以后新增 Demo **不需要改任何动画代码**，只要按上面三步登记就行。直接访问 `demos/xxx.html` 或在新标签页打开卡片时，不会经过播放页，保持原样。

## 改文案 / 换名字

`content/content.js` 里：

- `brand.name` / `brand.initial`：左上角的名字和 Logo 字母
- `hero.title`：大标题。数组里每一项是一行；想强调的词用 `<span class="em">词</span>` 包起来，会出现橘色荧光笔
- `hero.sub`：标题下面那句话
- `stats`：底部数据条。`key: "posts"` / `"demos"` 会自动数，其它直接写 `value`；想让某个数字**能点着跳转**，加一个 `href`，比如 `{ key: "posts", label: "篇文章", href: "#journal" }`，加了 href 的项会多一个向下的小箭头，鼠标移上去会浮起一格
- `about` / `reach` / `footer`：关于、联系、页脚

## 换成自己的头像

打开 `index.html`，找到：

```html
<div class="portrait" id="portrait">
  <span>头像位置 · 4:5</span>
</div>
```

换成：

```html
<div class="portrait">
  <img src="assets/me.jpg" alt="我的照片">
</div>
```

## 调视觉

`assets/style.css` 最上面的 `:root` 里：

| 变量 | 作用 |
| --- | --- |
| `--paper` | 纸的底色（现在是暖米色） |
| `--ink` | 主要文字色 |
| `--accent` | 强调色（荧光笔、小圆点、hover） |
| `--serif` / `--sans` | 标题 / 正文的字体 |
| `--veil` | 首屏那层柔光罩的浓度，`0.3` 更透、`0.8` 更白 |

### 首屏视频和字体为什么不会「开页顿一下」

- 视频是站内的 `assets/hero.mp4`（1440×964，H.264，24fps，无音轨，13 秒，约 1.1MB，moov 在文件头）。之前用的是 CloudFront 上 13MB 的原片：要跨境握手、下完首段才出第一帧，期间 `<video>` 没东西可画，首屏就是那张静态渐变。
- `poster="assets/hero-poster.webp"` 是**成片的第一帧**（88KB），并在 `<head>` 里 `preload` 了。画面先出来，视频解码好接着动，中间不空也不跳；封面用「视频挂掉时」的 `.hero--fallback` 兜底也换成了这张图。
- 压缩记录：源片 1756×1176 / 8 Mbps / 13MB → `ffmpeg -an -vf scale=1440:-2 -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart` → 1.12MB / 0.69 Mbps。想换片子照这个命令来，或者直接替换 `assets/hero.mp4` + 用第一帧重做 `hero-poster.webp`。
- Google Fonts 的样式表原来是渲染阻塞的（`<link rel="stylesheet">`），网慢或不通时首屏一直白着：实测本地 FCP 1.58s，改成 `media="print" onload="this.media='all'"` 后 0.13s。没 JS 时 `<noscript>` 里还有一份正常链接；连不上 Google 时标题先用 `Songti SC` / `SimSun` 兜底，不挡页面。

首屏背景视频在 `index.html` 的 `<video>` 里，换 `src` 和 `poster` 就行；视频挂了会自动退回封面图。

### 区块高度是跟着窗口走的

「文章」「Demo」这两个区块的留白、行高、卡片高度都同时受**宽度和高度**约束（`min(6.6vw, …)`、`10.7vh - 34px` 这类写法），目的是：点导航跳过去时，整块**刚好一屏**，最后一行不会被切在屏幕外。

- 大屏（1920×1080）：留白松开，一行 100px 出头
- 笔记本半屏（1086×~700）：自动收紧到 75%–90% 屏高
- 窗口再矮（≤700px 高）：还有一条 `@media (max-height: 700px)` 把说明文字收成一行（只对 ≥761px 宽的桌面生效，不影响手机）

想更松或更紧，改 `assets/style.css` 里 `.section` 的 `padding`、`.post__link` 的 `padding`、`.demo__stage` 的 `max-height` 三处就够。

### 点导航后，屏幕里只有这一个模块

`#journal`、`#lab`、`#about` 都带了 `min-height: calc(100svh - 70px)`（70px = 吸顶后的导航高度）：

- 点「文章」，文章区自己占满导航以下的整屏，**Demo 不会从屏幕底部露一角**；Demo 也因此被整体推到下一屏。
- 点「Demo」同理，下面的「关于」也不会探头。
- 点「关于」，关于区块同样占满整屏，下面的「联系」不会探出来。
- 内容比一屏矮时，区块底部留白（不缩水）；内容比一屏高时，正常往下滚。
- 手机上同样生效；屏太小时（内容本身就超过一屏）自然失效，不影响阅读。

**关于**（`#about`）比较特殊：左列头像是 4:5 的框，加 4 行小表固定比一屏高出几十像素，只给 `min-height` 还会被裁掉最后一行。所以它按视口高度收自己：

- `#about { --portrait-w: clamp(160px, calc(65.5svh - 232px), 280px) }`，`.portrait` 用这个宽度，保持 4:5，矮屏自动变窄，整块正好落在一屏里。
- 左列仍留 280px，小表文字不跟着折行；高屏多出来的高度由 `#about .about { align-content: center }` 上下均分。
- `@media (max-height: 700px)` 里把小表行距压到 7px，很矮的桌面窗口（如 1280×600）也能一屏放下。
- 手机竖屏（≤900px 宽）头像和正文上下叠放，内容本身就超过一屏，正常滚动。
- 实测：宽 1280–1920、高 600–1080 的桌面视口，点「关于」后区块底部都正好贴住屏幕底边（溢出 0px）。

**首页文章区**不再靠底部留白凑一屏：桌面端（≥761px）`app.js` 的 `initScrollBoxes()` 会按「一屏 − 导航 − 标题 − 底部入口」现算窗口高度，能放几条整行就放几条——900 高正好放完首页 6 条，780 高放 5 条（第 6 条在窗内滚），底部「全部文章 39 篇 →」永远贴底。高度结算见 `.scrollwrap--posts` 那段 `@media (min-width: 761px)`。


### 首页只放最新 6 条，全量在 articles/index.html

- 首页文章窗口渲染 `C.posts.slice(0, 6)`（`assets/app.js` 的 `HOME_POSTS`），窗口下面那条「全部文章 39 篇 →」指向 `articles/index.html`。改条数只改这一个常量。
- 归档页不写死任何条目：`assets/archive.js` 读 `content.js` 渲染，按年份分段、日期倒序，可按「判断 / 交付 / 算账 / 组织」四条主线和年份交叉筛。计数会随另一个维度实时变，链接一律是相对同目录的 `xxx.html`。
- 主线归属写在 `archive.js` 顶部的 `CATS`（按 slug 列）。新增文章要补进去，否则默认归「交付」。
- 归档页样式在 `assets/archive.css`，只有自己的类，不动首页；顶栏和页脚复用 `page.css` 的 `.topbar` / `.footer`。
- 归档页的 `.arc-head` 用 `padding-block` 而不是 `padding` 简写——简写会把 `.wrap` 的左右内边距一起清掉，手机上文字会贴边。
- 归档页头压成一横条：左边「01 — ARCHIVE + 标题 + 一行说明」，右边「篇目 / 跨度 / 最近更新」三个数字并排在底部对齐（`.arc-head__stats` 里用 `div + div` 加竖分隔线）。整块约 180px 高，筛选条紧跟着它，不再占半屏。

### 文章 / Demo 是固定高度的滚动窗口

列表和卡片都装在一个**固定高度的窗口**里（`.scrollwrap` + `.scrollwrap__box`）：内容多了在窗口内部滚动，内容少了也不缩——加文章、删文章，区块高度都不跳。

| 窗口 | 预算高度 | 常态 | 内容变多时 |
| --- | --- | --- | --- |
| 文章（≥761px） | 不写死，`app.js` 按一屏剩余高度现算 | 900 高放完 6 条、780 高放 5 条 | 超过窗高的部分在里面滚（窗只装整行） |
| 文章（≤760px） | 不套窗口，跟页面滚 | — | — |
| Demo | `clamp(300px, 52vh, 482px)` | 固定留出 1 行卡片的空间 | 第 4 个起在里面滚 |

- CSS 里的 `max-height` 只是**预算**，真正的 `height` 由 `app.js` 的 `initScrollBoxes()` 写死：它按每一条**真实的底边**累加，装满整行就停——所以窗口只装整行，不会把某一行切成两半，也不会因为只剩 1 条就塌成一小截；窗口一变尺寸会重新算。
- 文章标题长，一行放不下会被挤成两行（`.post__title` 用 `-webkit-line-clamp: 2` 卡住，最多两行）；标签列用 `max-content` 且 `flex: 0 0 auto`，否则标题一长就会把标签挤成一字一个圆点。
- 39 篇的标题长短不一，行高并不完全相等，所以 `initScrollBoxes()` 不再假设「行距固定」，改按每行实际高度累加。
- 滚动条是自定义的 6px 细条，靠 `margin-right: -6px` 挪到内容栏右边的留白里，所以正文和卡片的右边缘仍然和上面的分隔线**严格对齐**。
- 手机（≤760px）上不套第二层滚动：窗口高度放开，跟页面一起滚（手指很难判断在滚谁）。
- 想改窗口大小：Demo 改 `assets/style.css` 里 `.scrollwrap--demos` 的 `max-height`（这是预算，行数按它算）；文章窗口想收一点就改 `#journal` 的 `padding-block`（留白少了，能放的整行就多一行）。

### 文章页 / Demo 页的「返回」

顶栏那个 `← 返回` 是**带锚点**的链接，不是回整页顶部：

| 页面 | 链接 | 落点 |
| --- | --- | --- |
| `articles/index.html` | `../index.html#journal` | 首页的「01 文章」区块 |
| `articles/<单篇>.html` | `index.html` | 全部文章（`articles/index.html`） |
| `demos/*.html` | `../index.html#lab` | 首页的「02 Demo」区块 |

文章页返回的是**列表页**而不是首页：首页只放最新 6 条，从归档点进去的旧文如果回首页，那一篇根本不在窗口里，等于把人丢在一个找不到刚才内容的地方。列表页顶栏再有「← 返回」回首页，链条是 首页 → 全部文章 → 单篇。

Demo 页还是回首页 `#lab`，因为首页 Demo 窗口只有一行卡片、点进去的那个一定还在。区块上有 `scroll-margin-top: 70px`（正好是吸顶导航的高度），落点正好在导航下方，标题不会被压住。以后如果新增第三个模块（比如 `<section id="notes">`），把新页面顶栏的 `href` 改成 `../index.html#notes` 就行。

页脚那个「回到首页 ↗」是回整页顶部，和顶栏的「返回」不是一回事，别弄混。

## 注意

- 页面用的是普通 `<script>` + 全局变量，**不要改成 `type="module"`**，否则 `file://` 直接打开会失效。
- 文章链接都是相对路径，`articles/` 里的页面引用样式要写 `../assets/...`。
- 内容全部是本地静态文件，想上线直接把这个文件夹丢到任意静态托管（GitHub Pages / Vercel / 对象存储）即可，没有构建步骤。
