# Weiyi Wang's homepage

Source of my personal academic homepage, built with [al-folio](https://github.com/alshedivat/al-folio) v1.2 (Jekyll) and deployed to GitHub Pages by GitHub Actions.

## 内容在哪里改

| 想改的内容 | 文件 |
|---|---|
| 姓名、网址、站点描述、功能开关 | `_config.yml` |
| 首页经历与获奖摘要 | `_pages/about.md`、`_pages/zh/about.md`；头像 `assets/img/prof_pic.jpg` |
| 首页联系方式（邮箱、GitHub、Google Scholar） | `_data/socials.yml` |
| 论文列表 | `_bibliography/papers.bib`（`website` 指向站内项目介绍，`doi` 对应 ACM 原文，`month`、`ccf` 和 `author_role_*` 控制展示信息） |
| 会议 / 期刊徽章颜色 | `_data/venues.yml` |
| 新闻 | `_news/` 下每条一个 `.md` 文件 |
| 项目页 | `_projects/` 下每个项目一个 `.md` 文件；图片放 `assets/img/projects/`，设备管理演示视频放 `assets/video/` |
| 获奖页（中英文奖项名称和年份） | `_data/awards.yml`；CV 的奖项摘要独立维护 |
| 英文 CV 页面与 PDF | `_data/cv.yml`；用 RenderCV 生成 `assets/rendercv/rendercv_output/Weiyi_Wang_CV.pdf` |
| 中文 CV 页面与 PDF | `_pages/zh/cv.md`；运行 `python bin/render_chinese_cv.py`，输出 `assets/pdf/Weiyi_Wang_CV_ZH.pdf` |
| 双语站内搜索 | `_data/search.yml`，可为页面添加中英文关键词 |
| 双语字体与页面样式 | `assets/css/languages.css` |

## 中英文内容

英文页面保持现有网址，中文版在 `/zh/`。导航栏自动连接同一页面的另一种语言。更新简介、项目或简历时，同步编辑 `_pages/zh/` 中的中文版。动态在同一个 `_news/` 文件中维护英文正文和 `content_zh`。两种语言共用图片和 BibTeX，简历页均提供中英文 PDF。生成中文 PDF 需要 `markdown-it-py`、`playwright`、Chrome 或 Chromium 和中文字体。可用 `CHROME_PATH` 指定系统浏览器，或运行 `playwright install chromium`。

## 部署（GitHub Pages）

1. 仓库 `OnlyWanggg/onlywanggg.github.io` 的 Settings → Pages → Source 选 **GitHub Actions**。
2. 推送到 `main` 后，**Deploy site** 会构建并发布。也可在 Actions 手动运行。
3. 访问 `https://onlywanggg.github.io`。

更新简历时，可先生成 PDF 并与数据文件一同推送。若交给 Render a CV 生成英文 PDF，等该工作流提交后，到 Actions → Deploy site → **Run workflow** 发布最新版本。

## 本站相对 al-folio 模板的改动

- 删除了模板自带的示例内容，包括博客、书架、课程、示例论文和图片，以及只服务于模板仓库本身的 workflow 和文档。只保留 `deploy.yml` 和 `render-cv.yml` 两个 workflow。
- `third_party_libraries.download: true`：构建时把 JS/CSS 库、Google Fonts 和图标字体下载到本站，国内访客不再依赖 jsDelivr 和 Google。另外为 Font Awesome 和 Academicons 补充了字体目录的下载地址，否则图标会缺字体。
- 双语布局覆盖了 al-folio 的首页、导航、页脚和页面元数据。`_includes/news.liquid` 按页面语言显示动态，日期精确到年月。
- `assets/rendercv/design.yaml` 已按 RenderCV 2.x 重写。`render-cv.yml` 现在显式传入 `--design` 和 `--locale-catalog`，因为 RenderCV 2.x 不会读取 settings.yaml 里写的这两个路径。

## License

Site theme: al-folio, MIT License (see `LICENSE`). Paper PDFs in `assets/pdf/` are published under CC BY 4.0 by their authors.
