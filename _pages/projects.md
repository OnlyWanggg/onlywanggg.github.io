---
layout: page
title: Projects
permalink: /projects/
description: Research systems and an engineering deployment. Select a card for details, figures and demo videos.
nav: true
nav_zh: 项目
nav_order: 3
wide: true
---

{% assign sorted_projects = site.projects | sort: 'importance' %}
<div class="project-grid">
{% for project in sorted_projects %}
{% include project-card.liquid project=project %}
{% endfor %}
</div>
