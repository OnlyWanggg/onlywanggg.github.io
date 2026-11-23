---
layout: project
lang: zh-CN
title: 实验室大型设备管理
permalink: /zh/projects/labmonitor/
description: 使用贴附式多传感器采集信号，由 Jetson 在边缘端实时识别共享仪器的运行状态。
img: assets/img/projects/labmonitor-sensors.jpg
img_fit: cover
project_card: true
importance: 3
badges:
  - { label: "已部署", tone: accent }
  - { label: "2026.02–2026.08" }
  - { label: "Jetson · TensorRT · Home Assistant" }
metrics:
  - { value: "4", label: "种工作状态" }
  - { value: "0.885", label: "状态识别 F1" }
  - { value: "≈5%", label: "转速误差（占满转速）" }
actions:
  - { label: "观看演示", url: "#demo", icon: "fa-solid fa-play", primary: true }
---

**2026 年 2–8 月** · 已在上海交通大学生命科学技术学院部署。

高速冷冻离心机等大型共享仪器往往缺少远程状态接口。我们利用电机和压缩机工作时产生的声音与低频磁场变化，实时识别仪器的运行状态并估计转速。传感器贴在设备表面即可采集信号，仪器内部无需改装。

## 硬件与数据流程

{% include labmonitor-photos.liquid %}

1. **贴附式传感器。** 采集单元集成麦克风、磁力计等多种传感器，可实时查看各传感器的状态。
2. **Jetson 边缘计算设备。** 接收传感器数据，通过 TensorRT 在本地运行识别模型，输出运行状态类别和转速估计。
3. **Home Assistant 面板。** 展示仪器运行状态，并提供状态提醒和预约功能。

## 演示视频 {#demo}

该工作是实验室「上海交大大型仪器智能管理」项目的一部分：该项目为上海交大 1000 余台大型科研仪器定制传感网络。第一个视频是系统概览，第二个视频展示我参与的离心机运行监测。

{% include video-figure.liquid src="/assets/video/smart-equipment-demo.mp4" poster="/assets/img/demos/smart-equipment-demo.jpg" duration="1:23" label="上海交大大型仪器智能管理系统概览" caption="系统概览：上海交大大型仪器智能管理。" id="demo-overview" %}

{% include video-figure.liquid src="/assets/video/labmonitor-demo.mp4" poster="/assets/img/projects/labmonitor-demo-poster.jpg" duration="4:15" label="离心机运行监测演示" caption="离心机运行监测：实时识别工作状态并估计转速。" id="demo-centrifuge" %}

## 实验结果与我的贡献

- 可识别 **4 种工作状态**（F1 为 **0.885**），同时估计连续转速（平均误差约为满转速的 **5%**）。
- 我负责识别算法设计和 Home Assistant 前端开发，将模型输出接入监测面板。
