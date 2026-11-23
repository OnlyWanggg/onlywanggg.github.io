---
layout: page
title: Lab-Instrument Management
description: Surface-mounted sensors and real-time classification on Jetson for shared laboratory instruments.
img: assets/img/projects/labmonitor-sensors.jpg
importance: 3
permalink: /projects/labmonitor/
---

**February–August 2026** · Deployed at the School of Life Sciences, Shanghai Jiao Tong University.

Shared instruments such as high-speed refrigerated centrifuges often lack a remote status interface. We built a system that identifies their working state and estimates rotor speed using the acoustic hum and magnetic-field fluctuations produced by motors and compressors. The sensors attach to the outside of the instrument.

## Hardware and data flow

{% include labmonitor-photos.liquid %}

1. **Surface-mounted sensing unit.** It houses multiple sensors, including a microphone and a magnetometer. Each sensor’s status can be viewed in real time.
2. **Jetson edge computer.** It receives the sensor streams and runs the recognition model locally with TensorRT, producing a state classification and speed estimate.
3. **Home Assistant dashboard.** It shows live instrument status and supports alerts and reservations.

## Demo {#demo}

{% include labmonitor-video.liquid %}

## Results and my role

- Identifies **four working states** (F1 **0.885**) and estimates continuous rotor speed (mean error about **5% of full speed**).
- I designed the recognition algorithms and developed the Home Assistant interface, from receiving model outputs to displaying the instrument state.
