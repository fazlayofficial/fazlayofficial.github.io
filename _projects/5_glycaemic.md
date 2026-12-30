---
layout: page
title: Adverse Glycaemic Event Forecasting on Edge Devices
description: Resource-efficient hypoglycaemia forecasting from CGM time-series data for ARM Cortex-M wearable platforms.
img: assets/img/projects/glycaemic.svg
importance: 2
category: Ongoing
---

## Project Overview
I am the Lead Researcher for a project developing resource-efficient hypoglycaemia forecasting models from continuous glucose monitoring (CGM) time-series data, targeting ARM Cortex-M wearable platforms for real-time predictive alerts without cloud dependency.

### Current Progress & Goals:
* **Edge forecasting:** Lightweight models for ARM Cortex-M7 architecture with memory constraints below 256 KB SRAM.
* **Explainability:** Integrating SHAP-based explainability to improve clinical interpretability of edge-based predictions.
* **Optimization:** Batch ensembling and FP16 post-training quantization; related work achieved 96.0% hypoglycemia recall with a 10.27 KB quantized model (IEEE PECCII 2026).

**Tech:** TinyML, ARM Cortex-M7, CGM time-series, SHAP, FP16 quantization.
