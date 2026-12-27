# Weiyi Wang's homepage

Source of [Weiyi Wang's academic homepage](https://onlywanggg.github.io/) and its [Chinese edition](https://onlywanggg.github.io/zh/), built with [al-folio](https://github.com/alshedivat/al-folio) v1.2 (Jekyll) and deployed to GitHub Pages by GitHub Actions. The visible design is a custom theme layer called **Signal** (see below); al-folio still provides the build pipeline, BibTeX rendering, CV rendering and search.

## 内容在哪里改

| 想改的内容 | 文件 |
|---|---|
| 姓名、网址、站点描述、功能开关 | `_config.yml` |
| 首页首屏头衔与简介 | `_pages/about.md`、`_pages/zh/about.md` 的 `subtitle`、`summary`；头像 `assets/img/prof_pic.jpg` |
| 首页其余内容：一句话定位、研究方向标签、要点数字、演示视频卡片、教育与实习、主要荣誉、学生工作 | `_data/home.yml`（中英文写在同一条目的 `en` / `zh` 里） |
| 首页联系方式（邮箱、Google Scholar） | `_data/socials.yml` |
| 论文列表 | 同行评审论文 `_bibliography/papers.bib`，预印本 `_bibliography/preprints.bib`。`system` 是标题上方的系统名，`tldr_en` / `tldr_zh` 是一句话摘要，`talk_en` / `talk_zh` 是报告标签，`demo` 是演示视频；`website` 指向站内项目页，`doi` 对应出版商原文（ACM DL / IEEE Xplore），`intl_rank`（英文页置顶的国际公认等级）、`ccf`（中文页置顶、英文页置后）、`author_role_*`、`month` 控制标签与日期 |
| 新闻 | `_news/` 下每条一个 `.md` 文件（英文正文 + `content_zh`） |
| 项目页 | 英文 `_projects/`，中文 `_pages/zh/*.md`。front matter 的 `badges`（标签）、`metrics`（指标条）、`actions`（按钮）由 `_layouts/project.liquid` 渲染；图片放 `assets/img/projects/`，视频放 `assets/video/`，用 `{% include video-figure.liquid src=... %}` 插入 |
| 获奖页（中英文奖项名称和年份） | `_data/awards.yml`；CV 的奖项摘要独立维护 |
| 英文 CV 页面与 PDF | `_data/cv.yml`；用 RenderCV 生成 `assets/rendercv/rendercv_output/Weiyi_Wang_CV.pdf` |
| 中文 CV 页面与 PDF | `_pages/zh/cv.md`；运行 `python bin/render_chinese_cv.py`，输出 `assets/pdf/Weiyi_Wang_CV_ZH.pdf` |
| 双语站内搜索 | `_data/search.yml`，可为页面添加中英文关键词 |
| 配色、字体、版式 | `assets/tech/tech.css`（顶部的 CSS 变量即深色 / 浅色两套配色） |
| 演示视频弹窗、摘要 / BibTeX 展开 | `assets/tech/tech.js` |

## Signal 主题（2026-11 改版）

- **思路**：研究内容是“让设备已有的信号变成传感器”，所以视觉借鉴测量仪器：石墨深色底、一种信号青色、等宽字体读数、细线网格。默认深色，右上角可切换浅色（选择会被记住）。
- **克制**：没有粒子、水波、打字机、视差等动画；唯一的动效是悬停 / 聚焦时的边框与颜色变化，系统开启“减少动态效果”时也会关闭。
- **结构**：`_layouts/default.liquid`（页头、页脚、视频弹窗）、`about.liquid`（首页）、`page.liquid`（普通页面头部）、`project.liquid`（项目页）、`bib.liquid`（论文卡片），组件在 `_includes/`（`header`、`footer`、`page-band`、`section-head`、`demo-card`、`demo-dialog`、`project-card`、`news`、`awards`、`video-figure`）。
- **字体**：标题 Space Grotesk、标签与数字 JetBrains Mono，均为 SIL OFL 1.1 授权，仅含拉丁字符子集（共约 60 KB），放在 `assets/tech/fonts/`（附许可证）；中文使用系统字体。
- **样式文件不经过 PurgeCSS**：`assets/tech/` 不在 `purgecss.config.js` 的 `assets/css/*.css` 范围内，运行时才出现的类名不会被删掉。
- **演示视频**：`magharp-demo.mp4` 为无线充实时电磁信号与识别演示，`magharp-car-demo.mp4` 为面向用户的模拟车机交互演示；`singsprite-demo.mp4`、`smart-equipment-demo.mp4` 来自导师主页（lanqing-sjtu.github.io/academic）的 Demo 栏目；后者原为 HEVC，已转为浏览器通用的 H.264 720p。`labmonitor-demo.mp4` 为自己录制的离心机演示。

## 中英文内容

英文页面保持现有网址，中文版在 `/zh/`。导航栏自动连接同一页面的另一种语言。更新简介、项目或简历时，同步编辑 `_pages/zh/` 中的中文版，首页文字同步改 `_data/home.yml` 的 `en` / `zh`。动态在同一个 `_news/` 文件中维护英文正文和 `content_zh`。 论文发表动态同时标注会议或期刊的 CCF 等级。期刊分区注明榜单、版本及学科，会议论文只填写适用的会议等级。两种语言共用图片和 BibTeX，简历页均提供中英文 PDF。生成中文 PDF 需要 `markdown-it-py`、`PyYAML`、`playwright`、Chrome 或 Chromium 和中文字体。可用 `CHROME_PATH` 指定系统浏览器，或运行 `playwright install chromium`。

## 部署（GitHub Pages）

1. 仓库 `OnlyWanggg/onlywanggg.github.io` 的 Settings → Pages → Source 选 **GitHub Actions**。
2. 推送到 `main` 后，**Deploy site** 会构建并发布。也可在 Actions 手动运行。
3. 访问 `https://onlywanggg.github.io`。

更新简历时，可先生成 PDF 并与数据文件一同推送。若交给 Render a CV 生成英文 PDF，等该工作流提交后，到 Actions → Deploy site → **Run workflow** 发布最新版本。

## 本站相对 al-folio 模板的改动

- 删除了模板自带的示例内容，包括博客、书架、课程、示例论文和图片，以及只服务于模板仓库本身的 workflow 和文档。只保留 `deploy.yml` 和 `render-cv.yml` 两个 workflow。
- `third_party_libraries.download: true`：构建时把 JS/CSS 库、Google Fonts 和图标字体下载到本站，国内访客不再依赖 jsDelivr 和 Google。另外为 Font Awesome 和 Academicons 补充了字体目录的下载地址，否则图标会缺字体。
- 页面外观由 Signal 主题接管（见上文）。al-folio 的 `head.liquid` 与脚本仍然保留；主题切换沿用 al-folio 的 `theme.js`，只把默认值改为深色、按钮改为深 / 浅两态。
- `_includes/news.liquid` 按页面语言显示动态，日期精确到年月。
- `assets/rendercv/design.yaml` 已按 RenderCV 2.x 重写。`render-cv.yml` 现在显式传入 `--design` 和 `--locale-catalog`，因为 RenderCV 2.x 不会读取 settings.yaml 里写的这两个路径。

## License

Site theme: al-folio, MIT License (see `LICENSE`). Signal theme fonts: Space Grotesk and JetBrains Mono, SIL Open Font License 1.1 (see `assets/tech/fonts/`). Paper PDFs in `assets/pdf/` are published under CC BY 4.0 by their authors.
