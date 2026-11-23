---
layout: page
lang: zh-CN
title: 项目
permalink: /zh/projects/
description: 科研系统与工程部署。选择项目查看详情、配图和演示视频。
wide: true
---

{% assign chinese_projects = site.pages | where: 'lang', 'zh-CN' | where: 'project_card', true | sort: 'importance' %}
<div class="project-grid">
{% for project in chinese_projects %}
{% include project-card.liquid project=project %}
{% endfor %}
</div>
