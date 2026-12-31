# Early crowd alerts for large gatherings

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

In simulation, we compare threshold, trend and forecast alerts on warning time, misses and false alarms under imperfect counts. *Results are not yet available: no experiment has been run.*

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

| Method | Lead time | Missed | False alarms per hour | With sensor faults |
| --- | --- | --- | --- | --- |
| Threshold |  |  |  |  |
| Trend |  |  |  |  |
| Forecast |  |  |  |  |

## Discussion plan

State what a field trial would need to establish.

## Threats and ethics

Simulation cannot show real safety. Do not use the system for live crowd decisions without authorised field validation and human oversight.

## Work plan

1. Validate assumptions with a specialist.
2. Build and sanity-check the simulator.
3. Freeze rules and run unseen scenarios.

*AI assistance was used in drafting.*
