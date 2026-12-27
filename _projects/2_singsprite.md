---
layout: project
title: SingSprite
description: Helping blind users interact with home appliances through the hum of their power supplies.
img: assets/img/projects/singsprite_teaser.png
importance: 2
permalink: /projects/singsprite/
related_publications: true
badges:
  - { label: "SenSys 2026", tone: venue }
  - { label: "CORE A*", tone: accent }
  - { label: "First student author" }
  - { label: "Oral · SenSys 2026", tone: warm }
  - { label: "CCF-B" }
metrics:
  - { value: "0.95", label: "F1, 100 appliances" }
  - { value: "0.92", label: "F1, 8 device types" }
  - { value: "16", label: "blind participants" }
  - { value: "1.5 s", label: "per interaction" }
actions:
  - { label: "Watch demo", url: "#demo", icon: "fa-solid fa-play", primary: true }
  - { label: "Paper PDF", url: /assets/pdf/SingSprite_SenSys2026.pdf, icon: "fa-solid fa-file-pdf" }
  - { label: "ACM Digital Library", url: "https://doi.org/10.1145/3774906.3800505", icon: "fa-solid fa-arrow-up-right-from-square" }
  - { label: "Journal Extension (IEEE TMC)", url: "https://doi.org/10.1109/TMC.2026.3765964", icon: "fa-solid fa-arrow-up-right-from-square" }
---

Touchscreen appliances give blind users no tactile feedback, and it is hard for them to tell whether a device is on or which program it is running. **SingSprite** lets a smartphone or smartwatch recognize nearby appliances and their working states from the high-frequency "humming" that their power-supply modules emit, and reports back through voice and vibration {% cite yang2026singsprite %}. Published in May 2026, with an extended journal version (**PowerWhisper**) published in *IEEE Transactions on Mobile Computing* in December 2026 {% cite yang2026powerwhisper %}.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/projects/singsprite_teaser.png" title="SingSprite overview" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The wearable device picks up the unique sound signature of each appliance and tells the user which appliance is nearby and what state it is in.
</div>

## Demo {#demo}

{% include video-figure.liquid src="/assets/video/singsprite-demo.mp4" poster="/assets/img/demos/singsprite-demo.jpg" portrait=true duration="2:03" label="SingSprite demo video" caption="SingSprite demo: recognizing appliances and their states from power-supply sound." %}

### Why

Physical buttons can tell users where controls are by touch, but that feedback disappears on flat panels. A smart-home app also typically needs the appliance to be connected or configured in advance. SingSprite uses sounds that many existing appliances already emit so the same phone or watch can assist across different devices.

### Key idea

A switched-mode power supply can emit faint high-frequency sound while operating. Changes in electrical load can shift its spectral pattern, so a short audio clip can carry cues about both the appliance and its current state. The spectrograms below compare the patterns of a lamp and projector across several settings.

{% include figure.liquid path="assets/img/projects/singsprite_spectrogram.png" alt="Spectrograms of power-supply sounds from a lamp and projector at different settings" class="img-fluid rounded z-depth-1" zoomable=true %}

### System

- **No tags, no retrofitting.** Appliances are identified by the acoustic fingerprint of their switched-mode power supplies, captured with commodity microphones.
- **Noise removal.** Variational mode decomposition (VMD) suppresses speech, music and other background sounds.
- **Low sampling rates.** An FCN-BLSTM autoencoder recovers stable features from the low-sampling-rate microphones of phones and watches.
- **Joint recognition.** A multi-stage LSTM classifier, *HumNet*, recognizes the appliance type and its working state at the same time.

{% include figure.liquid path="assets/img/projects/singsprite_pipeline.png" alt="HumNet feature extraction and joint appliance and state classification pipeline" class="img-fluid rounded z-depth-1" zoomable=true %}

<div class="caption">HumNet extracts acoustic features from the spectrogram and classifies the appliance and its state.</div>

### Evaluation

- **Appliance and state recognition:** end-to-end F1 of **0.95** across **100 appliances**.
- **Cross-device test:** overall F1 of **0.92** when evaluated across **eight different kinds of mobile devices**. Microphone frequency response affected performance.
- **User study:** with **16 blind participants**, SingSprite averaged **35 cm** of working distance and **1.5 seconds** per interaction in the study tasks. The comparison with RFID reported **5 cm** and **2.5 seconds** respectively.

The system depends on an appliance producing a usable acoustic signature. Recognition performance varies with microphone response, background noise and distance.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/singsprite_scenarios.jpg" title="Application scenarios" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Typical application scenarios of SingSprite.
</div>

### My role

I helped implement the system and contributed to experimental data collection and analysis. I am the first student author, and I gave the oral presentation at SenSys 2026 in Saint-Malo, France.
