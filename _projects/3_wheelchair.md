---
layout: page
title: Adaptive TinyML sEMG Wheelchair Control
description: Fully on-device, user-personalized sEMG wheelchair control on a 256 KB microcontroller (LOSO accuracy 56.8% to 95.5% after 120-second personalization).
img: assets/img/projects/wheelchair.svg
importance: 1
category: Ongoing
---

## Project Overview
I am currently acting as the Hardware Lead for developing an Adaptive TinyML-Based sEMG Wheelchair Control System.

### Current Progress & Goals:
* **Hardware Integration:** Designing an Adaptive TinyML framework to control a robotic wheelchair using Surface Electromyography (sEMG) signals.
* **Model Optimization:** Implementing a lightweight Convolutional Neural Network (CNN) on an ESP32 edge device, utilizing int8 quantization to reduce the model footprint by 65%.
* **Latency Reduction:** Optimizing the system for real-time inference with latency < 100ms, enabling fluid motor control for disabled users.
* **Algorithm Adaptation:** Addressing "concept drift" in bio-signals by experimenting with on-device transfer learning techniques.

* **On-device personalization:** In our Journal of Neural Engineering manuscript (under review), 120-second on-device personalization on a 256 KB Arduino Nano 33 BLE Sense Lite raised leave-one-subject-out gesture accuracy from 56.8% to 95.5% across 28 subjects, with 94.4--100% command accuracy in real-world trials across 9 subjects.