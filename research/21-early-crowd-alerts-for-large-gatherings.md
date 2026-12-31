# Early crowd alerts for large gatherings

**Aman Bohra · 31 December 2026**

> **Before you read:** This is a study I have planned but not run yet, and it hasn’t been peer reviewed. The numbers in any results table are made up to show how I would present them, so please don’t quote them. I listed the related work and tool behaviour from memory and still need to check them.

## Abstract

In simulation, we compare threshold, trend and forecast alerts on warning time, misses and false alarms under imperfect counts. *I haven’t run this study yet, so any figures further down are only examples.*

## Introduction

At large gatherings, density can build faster than manual reporting. Alerts must be early and credible enough for staff to act.

## Related work

Pedestrian flow models, including Fruin’s level-of-service work, crowd safety research and time-series anomaly detection.

## Questions and hypotheses

- RQ1: Does forecasting add warning time? H1: yes for gradual build-up, less for sudden surges.
- RQ2: How robust are alerts? H2: missing exit counts cause the largest degradation.

## Method

Model connected zones with capacities and flows. Create routine, peak, surge, blocked-exit and sensor-failure scenarios. Ask a crowd-safety specialist to set unsafe densities and response times. Tune on one scenario set and test on another, including layouts not used for tuning.

## Analysis plan

Report lead time, missed events and false alarms per operating hour across repeated runs, with worst cases as well as averages.

## Results

*The numbers in this table are made-up examples, not measurements.*

| Method (example numbers) | Lead time | Missed | False alarms per hour | With sensor faults |
| --- | --- | --- | --- | --- |
| Threshold | 2.1 min | 6 | 0.8 | 1.2 min |
| Trend | 3.8 min | 4 | 1.4 | 2.5 min |
| Forecast | 5.6 min | 3 | 1.1 | 3.4 min |

## Discussion plan

State what a field trial would need to establish.

## Threats and ethics

Simulation cannot show real safety. Do not use the system for live crowd decisions without authorised field validation and human oversight.

## Work plan

1. Validate assumptions with a specialist.
2. Build and sanity-check the simulator.
3. Freeze rules and run unseen scenarios.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
