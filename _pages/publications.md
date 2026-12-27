---
layout: page
permalink: /publications/
title: Publications
description: Peer-reviewed papers and preprints, newest first. Select a title for the project page or paper.
nav: true
nav_zh: 论文
nav_order: 2
wide: true
---

<h2 class="sub-head">Peer-reviewed</h2>
<div class="publications">
{% bibliography --group_by none %}
</div>

<h2 class="sub-head">Preprints</h2>
<div class="publications">
{% bibliography --file preprints --group_by none %}
</div>
