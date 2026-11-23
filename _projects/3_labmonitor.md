---
layout: project
title: Lab-Instrument Management
description: Surface-mounted sensors and real-time classification on Jetson for shared laboratory instruments.
img: assets/img/projects/labmonitor-sensors.jpg
img_fit: cover
importance: 3
permalink: /projects/labmonitor/
badges:
  - { label: "Deployed", tone: accent }
  - { label: "Feb–Aug 2026" }
  - { label: "Jetson · TensorRT · Home Assistant" }
metrics:
  - { value: "4", label: "working states" }
  - { value: "0.885", label: "state-recognition F1" }
  - { value: "≈5%", label: "speed error (of full speed)" }
actions:
  - { label: "Watch demos", url: "#demo", icon: "fa-solid fa-play", primary: true }
---

**February–August 2026** · Deployed at the School of Life Sciences, Shanghai Jiao Tong University.

Shared instruments such as high-speed refrigerated centrifuges often lack a remote status interface. We built a system that identifies their working state and estimates rotor speed using the acoustic hum and magnetic-field fluctuations produced by motors and compressors. The sensors attach to the outside of the instrument.

## Hardware and data flow

{% include labmonitor-photos.liquid %}

1. **Surface-mounted sensing unit.** It houses multiple sensors, including a microphone and a magnetometer. Each sensor’s status can be viewed in real time.
2. **Jetson edge computer.** It receives the sensor streams and runs the recognition model locally with TensorRT, producing a state classification and speed estimate.
3. **Home Assistant dashboard.** It shows live instrument status and supports alerts and reservations.

## Demos {#demo}

The work is part of the lab’s **SJTU Smart Equipment Manager**, a custom sensor network for managing more than 1,000 large scientific instruments at SJTU. The first video gives a system overview; the second shows the centrifuge monitoring that I worked on.

{% include video-figure.liquid src="/assets/video/smart-equipment-demo.mp4" poster="/assets/img/demos/smart-equipment-demo.jpg" duration="1:23" label="SJTU Smart Equipment Manager overview video" caption="System overview: SJTU Smart Equipment Manager." id="demo-overview" %}

{% include video-figure.liquid src="/assets/video/labmonitor-demo.mp4" poster="/assets/img/projects/labmonitor-demo-poster.jpg" duration="4:15" label="Centrifuge monitoring demo" caption="Centrifuge monitoring: working state and rotor speed in real time." id="demo-centrifuge" %}

## Results and my role

- Identifies **four working states** (F1 **0.885**) and estimates continuous rotor speed (mean error about **5% of full speed**).
- I designed the recognition algorithms and developed the Home Assistant interface, from receiving model outputs to displaying the instrument state.
