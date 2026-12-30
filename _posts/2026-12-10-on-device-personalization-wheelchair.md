---
layout: post
title: "120 Seconds to Personalize: On-Device Adaptive TinyML for sEMG Wheelchair Control"
date: 2026-12-10 12:00:00
description: "Leave-one-subject-out accuracy rose from 56.8% to 95.5% after 120 seconds of on-device personalization on a 256 KB Arduino Nano 33 BLE Sense Lite (manuscript under review at Journal of Neural Engineering)."
tags: research tinyml semg assistive-technology on-device-learning
categories: research
---

A wheelchair controlled by muscle signals sounds straightforward — until a new user sits in it. Surface electromyography (sEMG) patterns differ so much between people that a model trained on everyone else can fail on the one person who matters: the user in the chair.

Our recent work (manuscript **under review at Journal of Neural Engineering**) asks a practical question: *how little personal data, adapted entirely on-device, does it take to fix that?*

## The problem: leave-one-subject-out generalization

In a leave-one-subject-out (LOSO) evaluation — train on 27 subjects, test on the held-out 28th, repeat — our lightweight gesture-recognition model reached only **56.8% accuracy** on unseen users. That is the honest number most sEMG systems hide behind subject-specific training. For an assistive device, 56.8% is not a product; it is a safety problem.

## The approach: personalization that never leaves the microcontroller

Instead of collecting a large per-user dataset and retraining in the cloud, we personalize **on the device itself**:

* **Hardware:** Arduino Nano 33 BLE Sense Lite — **256 KB** of memory, no cloud connection required.
* **Calibration:** a single **120-second** guided personalization session from the new user.
* **Adaptation:** lightweight on-device updating of the model to the user's own sEMG patterns, within the microcontroller's memory and power budget.

## Results

* LOSO gesture accuracy across **28 subjects**: **56.8% → 95.5%** after the 120-second on-device personalization.
* Real-world command accuracy across **9 subjects**: **94.4–100%** in wheelchair control trials.

The jump matters more than the headline number. It shows that the generalization gap in sEMG control is not primarily a model-capacity problem — it is a **personalization problem**, and two minutes of on-device adaptation closes most of it without sending a single biosignal to a server.

## Why on-device?

For assistive technology, on-device personalization is not just an engineering preference:

1. **Privacy** — biosignals stay on the user's device.
2. **Access** — no internet, no subscription, no clinic visit for recalibration; critical in low-resource settings.
3. **Safety** — adaptation happens where control happens, with no network latency in the loop.

This builds on our earlier [TinySenseNet](/blog/2026/tinysensenet/) work on lightweight sEMG–IMU fusion, and it is the direction I want to push further: adaptive, clinically trustworthy TinyML that meets each user where they are.

*Status: manuscript under review. I will update this post with the citation once it is published.*
