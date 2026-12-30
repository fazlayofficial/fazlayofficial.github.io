---
layout: post
title: "Federated TinyML for E-Bike Safety: Detecting Phone Distraction Without Collecting Your Data"
date: 2026-12-30 12:00:00
description: "My emerging research direction: privacy-preserving federated TinyML across heterogeneous Android and iPhone smartphones to detect student phone-use distraction during e-bike riding — without raw sensor data leaving the device."
tags: research federated-learning tinyml privacy smartphone-sensing
categories: research
---

In Hangzhou, e-bikes are not recreation — they are how students get to class. And like everywhere else, some riders read, type, and scroll while moving. Detecting that distraction could prevent real injuries. But the obvious way to build such a detector — collect everyone's phone sensor data in the cloud and train a big model — creates a privacy problem worse than the one it solves.

My emerging research direction takes the opposite approach: **privacy-preserving federated TinyML across heterogeneous Android and iPhone smartphones**, detecting student phone-use distraction during e-bike riding **without raw sensor data leaving the device**.

## The task

From smartphone sensors alone (IMU, barometer, magnetometer), distinguish riding states such as:

* phone in pocket,
* phone on a handlebar mount,
* reading while riding,
* typing while riding,
* calling while riding.

Each phone trains a small local model on its own data. Only aggregated model updates — never raw sensor traces — are shared, using secure aggregation.

## Three hard problems I am working on

### 1. Heterogeneity is the norm, not the exception

Students do not carry identical phones. Sensor vendors, sampling rates, and noise characteristics differ across Android brands and iPhones, so a single global model fits nobody well. I am exploring **device-specific lightweight models** that share only aggregated updates, so personalization and collaboration coexist.

### 2. Labels without surveillance

Supervised learning needs labels, but asking riders to annotate their own distraction is unreliable — and monitoring their screens is exactly the surveillance we want to avoid. On Android, **screen-state signals provide weak labels** (screen on/off patterns during a ride). The challenge: iOS does not expose equivalent lock-state information. I am investigating how Android-derived weak supervision can support iOS devices that cannot label themselves.

### 3. Privacy leakage in rare cohorts

Secure aggregation hides individual updates inside a group average — but what if your sensor configuration is rare, and your aggregation cohort has only a handful of members? Small cohorts can leak identity or activity even when the cryptography works perfectly. I am analyzing this **rare-sensor cohort privacy leakage** and designing defences such as threshold-based release and cohort merging, so that being unusual does not mean being exposed.

## Where the project stands

I have built a bilingual (English/Chinese) web-based data-collection tool, [ride-data-collector](https://github.com/fazlayofficial/ride-data-collector), for guided, labelled sensor recordings across phone models, postures, and bike types. Pilot validation and university ethics approval are in progress before any student recruitment — because a privacy-preserving system should also be an ethically approved one.

## Why this matters beyond e-bikes

The pattern generalizes: safety-critical sensing on personal devices, where the data is too sensitive to centralize and the hardware is too diverse to standardize. If federated TinyML can work here — heterogeneous phones, weak labels, rare cohorts — it can work for wearable healthcare, industrial safety, and assistive technology too.

I welcome collaborations in federated learning, TinyML, and smartphone sensing: [fazlay.rabby@ieee.org](mailto:fazlay.rabby@ieee.org).
