"""Render the Chinese CV PDF from the same Markdown used by Jekyll.

Requires markdown-it-py, PyYAML, Playwright, a Chrome/Chromium browser and a CJK font.
Run from any directory. Set CHROME_PATH to use a system browser.
"""

import os
import re
from pathlib import Path

from markdown_it import MarkdownIt
from playwright.sync_api import sync_playwright
from yaml import safe_load


SITE = Path(__file__).resolve().parents[1]
SITE_URL = "https://onlywanggg.github.io"
SOCIALS = safe_load((SITE / "_data/socials.yml").read_text(encoding="utf-8"))
SCHOLAR_URL = f"https://scholar.google.com/citations?user={SOCIALS['scholar_userid']}"
OUTPUT = SITE / "assets/pdf/Weiyi_Wang_CV_ZH.pdf"

source = (SITE / "_pages/zh/cv.md").read_text(encoding="utf-8").split("---", 2)[2]
source = source.replace("{% include cv-downloads.liquid %}", "")
source = re.sub(
    r"{{\s*'(/[^']+)'\s*\|\s*relative_url\s*}}",
    lambda match: SITE_URL + match[1],
    source,
)
if "{%" in source or "{{" in source:
    raise ValueError("The Chinese CV contains an unsupported Liquid expression.")

content = MarkdownIt().render(source)
html = f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>王唯逸 · 个人简历</title>
<style>
@page {{ size: A4; margin: 9.5mm 13mm; }}
body {{
  font: 9.3pt/1.38 "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  color: #172237;
  margin: 0;
}}
h1 {{ font-size: 21.5pt; margin: 0; line-height: 1.18; letter-spacing: .06em; }}
header {{ margin-bottom: 2.2mm; }}
header p {{ font-size: 8.6pt; margin-top: 1mm; }}
h2 {{
  font-size: 11pt;
  color: #213b63;
  border-bottom: 1px solid #cbd6e6;
  margin: 2.1mm 0 0.9mm;
  padding-bottom: .3mm;
  break-after: avoid;
}}
p, ul {{ margin: 0 0 0.85mm; }}
ul {{ padding-left: 4.8mm; }}
li {{ margin-bottom: .38mm; break-inside: avoid; }}
a {{ color: #213b63; text-decoration: none; }}
</style>
</head>
<body>
<header>
  <h1>王唯逸</h1>
  <p><a href="mailto:weiyi_wang@sjtu.edu.cn">weiyi_wang@sjtu.edu.cn</a> ·
  <a href="{SITE_URL}/zh/">{SITE_URL}/zh/</a> ·
  <a href="{SCHOLAR_URL}">{SCHOLAR_URL}</a></p>
</header>
<main>{content}</main>
</body>
</html>"""

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv("CHROME_PATH") or None)
    page = browser.new_page()
    page.set_content(html)
    page.evaluate("document.fonts.ready")
    page.pdf(path=OUTPUT, prefer_css_page_size=True, print_background=True)
    browser.close()

print(OUTPUT)
