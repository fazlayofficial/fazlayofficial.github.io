---
layout: page
title: Privacy-Preserving Federated TinyML for E-Bike Safety
description: Federated TinyML across heterogeneous Android/iPhone smartphones to detect distracted e-bike riding without raw data leaving the device.
img: assets/img/projects/federated-ebike.svg
importance: 1
category: Ongoing
---

## Project Overview
I am the Lead Researcher for a privacy-preserving federated learning project that detects student phone-use distraction during e-bike riding -- pocket, handlebar mount, reading, typing, and calling -- from smartphone sensor data, without raw data leaving the device.

### Current Progress & Goals:
* **Heterogeneous devices:** Addressing sensor and model heterogeneity across Android and iPhone brands through device-specific lightweight models that share only aggregated updates.
* **Weak labels:** Using Android screen-state weak labels to support iOS devices, where lock-state information is unavailable.
* **Privacy analysis:** Investigating privacy leakage affecting users with rare sensor configurations, where small aggregation cohorts can reveal individual identity or activity despite secure aggregation, and designing threshold-based release and cohort-merging defences.
* **Data collection:** Built a bilingual (English/Chinese) web-based data-collection tool for guided, labelled sensor recordings across phone models, postures, and bike types: [ride-data-collector](https://github.com/fazlayofficial/ride-data-collector).
* **Status:** Pilot validation and university ethics approval are in progress prior to student recruitment.

**Tech:** Federated Learning, TinyML, Android/iOS smartphone sensing, IMU/barometer/magnetometer, secure aggregation.
