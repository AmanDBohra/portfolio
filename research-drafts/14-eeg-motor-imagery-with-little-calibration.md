# EEG motor imagery with little calibration

**Aman Bohra · Research draft, 31 December 2026**

> **Status:** working draft, not peer reviewed. No experiment has been run, so results are blank. Hypotheses are predictions, not findings. References and tool behaviour are listed from memory and have not been verified.

## Abstract

We measure how much alignment and pretraining reduce the calibration data a new user needs. *Results are not yet available: no experiment has been run.*

## Introduction

Long calibration sessions hinder brain-computer interfaces. Differences between people and sessions limit direct reuse of models.

## Related work

Common spatial patterns (Ramoser and colleagues, 2000), Riemannian classification (Barachant and colleagues, 2012), EEGNet (Lawhern and colleagues, 2018) and Euclidean alignment (He and Wu, 2020).

## Questions and hypotheses

- RQ1: How does accuracy grow with calibration trials? H1: transfer helps most below 20 trials per class.
- RQ2: Does alignment help all models? H2: gains differ by subject, and some see negative transfer.

## Method

Use BCI Competition IV 2a: nine subjects, 22 EEG channels, four classes, two sessions. Leave one subject out. Pretrain on the other eight, then add 0, 5, 10, 20 or 40 first-session trials per class. Test on the target’s second session. Include a target-only baseline. Fix band-pass, time window and tuning budget before testing, and estimate alignment from permitted data only.

## Analysis plan

Average over random calibration draws and five seeds. Report accuracy, kappa and calibration curves per subject. Use paired Wilcoxon tests with Holm correction and show effect sizes, given only nine subjects.

## Results

| Method | 0 | 5 | 10 | 20 | 40 |
| --- | --- | --- | --- | --- | --- |
| CSP |  |  |  |  |  |
| Riemannian |  |  |  |  |  |
| EEGNet |  |  |  |  |  |
| EEGNet with alignment |  |  |  |  |  |

## Discussion plan

Discuss who benefits, who is harmed by transfer and minutes saved.

## Threats and ethics

A small public cohort and offline testing limit claims. Follow dataset terms and attempt no re-identification.

## Work plan

1. Reproduce a within-subject baseline.
2. Add cross-subject splits.
3. Run calibration curves.

*AI assistance was used in drafting.*
