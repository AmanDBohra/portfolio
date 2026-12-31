# Anomaly alerts people do not ignore

**Aman Bohra · 31 December 2026**

## Abstract

We will compare alert rules by false alarms at equal detection of load failures.

## Introduction

Frequent false alerts train people to ignore them.

## Related work

Review time series anomaly detection and alert fatigue.

## Questions and hypotheses

- RQ1: Which method raises fewest false alarms? H1: Seasonal baselines beat fixed thresholds.
- RQ2: Do learned detectors add much? H2: Little on short histories.

## Method

Inject drops, spikes and missing loads into public series. Tune each detector on early data and test on later data.

## Analysis plan

Report precision, recall and detection delay at matched recall.

## What I will measure

False alarms per week and delay by method.

## Discussion plan

Recommend a default rule and when to upgrade.

## Threats and ethics

Injected faults may not look like real ones. No employer or client data, code or project details will be used.

## Work plan

1. Prepare series and faults.
2. Implement detectors.
3. Tune, test and analyse.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
