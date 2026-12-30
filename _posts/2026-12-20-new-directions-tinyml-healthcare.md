---
layout: post
title: "New Directions: TinyML Where the Cloud Cannot Go"
date: 2026-12-20 12:00:00
description: "Three project directions I am developing — SmartBowel Wear, adverse glycaemic event forecasting on Cortex-M, and ASD attention quantification with AR and computer vision — and the principle connecting them."
tags: research tinyml healthcare new-ideas
categories: research
---

Most of my projects start from the same observation: the places where intelligent sensing would help most are often the places where cloud computing helps least. A hospital ward with unreliable connectivity, a child's classroom, a patient's home at 3 a.m. — in each case, the intelligence has to live **on the device**, within milliwatts and kilobytes.

Here are three directions I am currently developing, and why each one needs TinyML rather than a server.

## 1. SmartBowel Wear: listening to the gut, on-device

Colorectal cancer risk stratification still depends on invasive, episodic screening. **SmartBowel Wear** is a textile-based wearable belt integrating MEMS acoustic sensors for continuous bowel-sound monitoring, with on-device DSP and TinyML classification. I am designing the sensing and classification pipeline as a collaborator supervised by [Dr. A. B. M. Sayeed Ud Doulah](https://eee.seu.edu.bd/employee/profile/MDAzNDQ5) at Southeast University.

The research challenge is signal quality: bowel sounds are faint, irregular, and buried in motion artifact. Extracting clinically meaningful features on a microcontroller — without streaming raw audio anywhere — is both a privacy requirement and an engineering constraint that shapes the whole design.

## 2. Forecasting adverse glycaemic events on Cortex-M

Continuous glucose monitors generate rich time-series data, but hypoglycaemia alerts are only useful if they arrive **before** the event, including when the phone is in another room. I lead a project developing resource-efficient hypoglycaemia forecasting models from CGM data, targeting ARM Cortex-M wearable platforms for real-time predictive alerts without cloud dependency.

The open questions are practical ones: how much temporal context does a forecast actually need, how small can the model get before sensitivity drops, and how do we keep false alarms low enough that users keep trusting the alert?

## 3. Quantifying attention in ASD with AR and computer vision

For children with Autism Spectrum Disorder, attention during learning tasks is usually assessed by human observation — valuable, but subjective and hard to scale. With Dr. Doulah's group, I develop supervised ML models on annotated video datasets to automatically detect attention lapses and distraction events during **augmented-reality literacy tasks**, paired with passive wearable IMU sensing (Fitbit Versa 3) for motor-behaviour monitoring.

The goal is not to replace teachers or clinicians, but to give them an objective, continuous measure they can act on.

## The connecting principle

Different organs, different sensors, same principle: **intelligence at the point of sensing**. On-device models protect privacy by construction, work without connectivity, respond in milliseconds, and cost little enough to reach the low-resource settings where the need is greatest. That is the research program behind my [projects](/projects/) — from [federated TinyML for e-bike safety](/blog/2026/federated-tinyml-ebike-safety/) to [on-device personalized wheelchair control](/blog/2026/on-device-personalization-wheelchair/).

If any of these directions overlap with your work, I would be glad to collaborate: [fazlay.rabby@ieee.org](mailto:fazlay.rabby@ieee.org).
