# Effort estimation for dashboard migration

**Aman Bohra · 31 December 2026**

## Abstract

We will see which static features of a Qlik app best predict the time needed to rebuild it.

## Introduction

Migration estimates often start from sheet counts. Set analysis, script length and model shape may matter more.

## Related work

Review software effort estimation and BI migration guidance.

## Questions and hypotheses

- RQ1: Which features predict rebuild time? H1: Expression complexity predicts better than sheet count.
- RQ2: Is a simple model good enough to use? H2: It beats the sheet-count rule on unseen apps.

## Method

Extract features from 30 public sample apps. Rebuild each in Power BI and log time per task. Fit a regularised linear model with leave-one-app-out testing.

## Analysis plan

Report absolute percentage error for the model and the baseline.

## What I will measure

Time per app, feature weights and prediction error.

## Discussion plan

Offer a short estimation checklist with its error range.

## Threats and ethics

One person's timings include learning effects. Sample apps may be tidier than real ones. No employer or client data, code or project details will be used.

## Work plan

1. Define features and a timing protocol.
2. Rebuild apps in random order.
3. Fit, test and report.

Warm regards,\
Aman Bohra\
☏ : +918369370199 / +918055382081\
✉️ : bohraaman@gmail.com\
in : [linkedin.com/in/aman-bohra](https://www.linkedin.com/in/aman-bohra)
