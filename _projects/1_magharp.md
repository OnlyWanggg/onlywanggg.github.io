---
layout: project
title: MagHarp
description: Turning the in-car wireless charger into a touch-free gesture sensor.
img: assets/img/projects/magharp_teaser.png
importance: 1
permalink: /projects/magharp/
related_publications: true
badges:
  - { label: "IMWUT / UbiComp 2026", tone: venue }
  - { label: "JCR Q1", tone: accent }
  - { label: "First author" }
  - { label: "Oral · UbiComp/ISWC 2026", tone: warm }
  - { label: "CCF-A" }
metrics:
  - { value: "97.6%", label: "accuracy, 7 gestures" }
  - { value: "3,500", label: "gesture samples" }
  - { value: "5 × 4", label: "chargers × phones" }
  - { value: "20 cm", label: "sensing range" }
actions:
  - { label: "Watch demos", url: "#demo", icon: "fa-solid fa-play", primary: true }
  - { label: "Paper PDF", url: /assets/pdf/MagHarp_IMWUT2026.pdf, icon: "fa-solid fa-file-pdf" }
  - { label: "ACM Digital Library", url: "https://doi.org/10.1145/3831984", icon: "fa-solid fa-arrow-up-right-from-square" }
---

**MagHarp** repurposes the wireless charging pad that is already built into many cars as a near-field electromagnetic sensor, so that the driver can answer a call or change the route with a mid-air gesture: no touchscreen, no voice command, and no modification to the charger or the phone {% cite wang2026magharp %}. Published in September 2026.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/projects/magharp_teaser.png" title="MagHarp overview" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    While driving, an incoming call or a route prompt needs a quick decision. The driver performs a gesture above the charging pad; MagHarp senses it through the charging signals and triggers the action on the phone or the infotainment system.
</div>

## Demos {#demo}

The first video shows the live electromagnetic signal changes and classifier output above the wireless charger; the second is a user-facing demo controlling a simulated in-car infotainment interface (music playback, voice assistant, and incoming calls).

{% include video-figure.liquid src="/assets/video/magharp-demo.mp4?v=261125" poster="/assets/img/demos/magharp-demo.jpg?v=261125" duration="0:29" label="MagHarp signal and gesture recognition demo" caption="Signal view: hand gestures above the wireless charger and the resulting live signal." id="demo-signal" %}

{% include video-figure.liquid src="/assets/video/magharp-car-demo.mp4" poster="/assets/img/demos/magharp-car-demo.jpg" duration="1:12" label="MagHarp simulated in-car infotainment demo" caption="User-facing infotainment demo: controlling simulated music playback, voice assistant, and incoming calls via mid-air gestures above the wireless charger." id="demo-car" %}

### Why

Touchscreens take the driver's eyes off the road. Voice assistants are slow, struggle with cabin noise and interrupt music and conversations. Mid-air gestures are silent and immediate, but cameras raise privacy and lighting concerns, millimeter-wave radar adds cost and integration effort, and acoustic sensing suffers from cabin noise and multipath.

### Key idea

- During Qi wireless charging, the pad emits strong near-field signals. A hand moving above it acts as a **capacitive bridge** and subtly modulates these signals.
- A low-cost seat retrofit, a piece of **conductive fabric on the seat surface**, couples the driver's body to the receiver, so the body works as an antenna and the perturbations can be picked up without touching the charger or the phone.

### System

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/magharp_overview.png" title="MagHarp pipeline" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Pipeline: STFT spectrogram, background subtraction, harmonic band selection with median filtering, band stitching and robust normalization, followed by a lightweight CNN-BiLSTM gesture classifier.
</div>

<div class="row">
    <div class="col-sm-7 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/magharp_hardware.jpg" title="Hardware prototype" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-5 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/magharp_gestures.jpg" title="Gesture set" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Left: the in-vehicle prototype (conductive fabric on the seat, signal amplifier and HackRF One). Right: the seven gestures (swipe up / down, single / double swipe, single / double / long press).
</div>

### Results

- **97.6%** average accuracy over 7 gestures on a 3,500-sample dataset.
- Generalizes across **5 wireless chargers** and **4 smartphones**, including on-road driving data.
- Works up to **20 cm** above the pad (15 cm recommended for robustness).

<div class="row justify-content-sm-center">
    <div class="col-sm-9 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/magharp_cars.jpg" title="Cars with wireless charging pads" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Wireless charging pads are already standard in many vehicles, which is what makes this approach deployable at almost no extra cost.
</div>

### My role

First author. I designed the conductive-fabric seat prototype, built the signal-processing and gesture-recognition pipeline, and carried out the experiments. I presented the paper in an oral session at UbiComp / ISWC 2026 in Shanghai.
